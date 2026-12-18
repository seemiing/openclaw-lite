const { fs, path, root, rel, files, texts } = require('./common.cjs');
const graph = JSON.parse(fs.readFileSync(path.join(__dirname, 'graph.json')));
const manifests = files.filter(f => f.endsWith('/openclaw.plugin.json') && rel(f).startsWith('extensions/')).map(f => ({ dir: rel(path.dirname(f)), m: JSON.parse(fs.readFileSync(f)) }));
fs.mkdirSync(path.join(__dirname, 'reports'), { recursive: true });
for (const batch of ['channels', 'providers']) {
    const items = manifests.filter(({ dir, m }) => batch === 'channels' ? m.channels?.length || dir === 'extensions/imap' : m.providers?.length && !['ollama', 'openrouter'].includes(path.basename(dir)));
    const removed = items.map(x => x.dir);
    const within = (f, ds) => ds.some(d => f === d || f.startsWith(d + '/'));
    const evidence = {};
    let rows = [], sections = [];
    for (const { dir, m } of items) {
        const inbound = graph.modules.flatMap(s => s.dependencies.filter(d => within(d.resolved || '', [dir]) && !within(s.source, removed)).map(d => ({ file: s.source, line: fs.readFileSync(path.join(root, s.source), 'utf8').split('\n').findIndex(l => l.includes(d.module)) + 1, target: d.resolved, typeOnly: d.dependencyTypes?.includes('type-only'), dynamic: d.dynamic })));
        const matches = texts([dir, m.id, ...(m.channels || []), ...(m.providers || [])], removed);
        evidence[m.id] = { dir, inbound, textMatches: matches };
        const prod = inbound.filter(e => !/(test|spec|__tests__)/.test(e.file));
        rows.push(`| ${m.id} | ${inbound.length} (${prod.length} ngoài test) | ${matches.length} | ${inbound.length ? 'Có cạnh import bị đứt' : 'Chưa thấy cạnh import; kiểm tra loader/config'} |`);
        sections.push(`## ${m.id}\n\nThư mục: \`${dir}\`. Manifest: channels=${JSON.stringify(m.channels || [])}, providers=${JSON.stringify(m.providers || [])}.\n\n${prod.length ? 'Build có nguy cơ lỗi do import tới file bị xóa; runtime lỗi nếu đường dẫn đó được thực thi.' : inbound.length ? 'Các import trong test sẽ hỏng khi chạy hoặc typecheck test. Chưa thấy import trực tiếp ngoài test.' : 'Không phát hiện import tĩnh từ phần giữ lại; điều này không bảo đảm build/runtime an toàn.'} Chức năng ${batch === 'channels' ? 'kênh/trigger' : 'provider, discovery và auth'} này sẽ mất khi plugin được yêu cầu.\n\nThay đổi tối thiểu: ${inbound.length ? 'gỡ hoặc chuyển các import dưới đây và cập nhật test tương ứng; ' : ''}gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.\n\n### Import từ ngoài toàn bộ batch\n\n${inbound.length ? inbound.map(e => `- \`${e.file}:${e.line}\` → \`${e.target}\`${e.dynamic ? ' (dynamic import)' : ''}${e.typeOnly ? ' (type-only)' : ''}`).join('\n') : 'Không phát hiện.'}\n\n### Tham chiếu chuỗi từ ngoài batch\n\nTất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.\n\n${matches.slice(0, 35).map(e => `- ${e.file}:${e.line}: ${e.text.slice(0, 240).replaceAll('`', '')}`).join('\n')}\n\n${matches.length > 35 ? `Còn ${matches.length - 35} dòng trong evidence JSON.` : ''}\n`);
    }
    let sdk = '';
    if (batch === 'providers') {
        let candidates = new Set(['openai','@anthropic-ai/sdk','@anthropic-ai/vertex-sdk','@google/genai','@mistralai/mistralai','@aws-sdk/client-bedrock-runtime']);
        for (const { dir } of items) {
            const f = path.join(root, dir, 'package.json');
            if (fs.existsSync(f))
                for (const dep of Object.keys(JSON.parse(fs.readFileSync(f)).dependencies || {}))
                    candidates.add(dep);
        }
        for (const mod of graph.modules.filter(s => within(s.source, removed)))
            for (const d of mod.dependencies)
                if (!d.module.startsWith('.') && !d.module.startsWith('node:') && !d.module.startsWith('openclaw') && !d.module.startsWith('@openclaw'))
                    candidates.add(d.module.startsWith('@') ? d.module.split('/').slice(0, 2).join('/') : d.module.split('/')[0]);
        sdk = '\n## Dependency vendor và dependency dùng chung\n\nKhông có import còn lại chỉ là ứng viên gỡ, chưa chứng minh dependency không dùng qua loader hoặc công cụ. Danh sách gồm cả dependency không phải SDK để tránh bỏ sót.\n\n| Dependency | Import trong phần giữ lại | Kết luận |\n|---|---|---|\n';
        for (const dep of [...candidates].sort()) {
            const uses = graph.modules.filter(s => !within(s.source, removed) && s.dependencies.some(d => d.module === dep || d.module.startsWith(dep + '/'))).map(s => s.source);
            evidence['dependency:' + dep] = uses;
            sdk += `| ${dep} | ${uses.length ? uses.slice(0, 12).map(s => '`' + s + '`').join('<br>') + (uses.length > 12 ? '<br>… ' + uses.length + ' file; xem evidence JSON' : '') : 'Không thấy'} | ${uses.length ? 'Giữ: còn import' : 'Ứng viên gỡ; kiểm tra package/build/chuỗi trước'} |\n`;
        }
        sdk += '\n## Bảo toàn 9router\n\nGiữ ollama và openrouter. Giữ api `openai-completions`, cấu hình custom provider `9router`, baseUrl, apiKey và model mapping. Giữ `packages/ai/src/transports.ts` và transport `packages/ai/src/transports/openai-completions-transport.ts` cùng dependency closure, SDK `openai` nếu còn import. Xóa extension openai không đồng nghĩa được xóa transport OpenAI-compatible. Chưa chạy request 9router, nên cần smoke test streaming, tools và lỗi xác thực với endpoint thực sau khi sửa.\n';
    }
    fs.writeFileSync(path.join(__dirname, `reports/batch-${batch}.md`), `# Tác động gỡ batch ${batch}\n\n| Plugin | Import từ phần giữ lại | Text match | Đánh giá |\n|---|---:|---:|---|\n${rows.join('\n')}\n\nSnapshot theo yêu cầu: 0759e2de9e6. Không xóa file. Phân tích tĩnh gồm test; các cạnh giữa hai thư mục cùng bị gỡ không phải blocker cho phần giữ lại. Không chạy build/runtime; unresolved dependencies và import tính toán có thể làm thiếu kết quả. Xem graph.json và batch-${batch}.evidence.json.\n\n${sdk}\n${sections.join('\n')}`);
    fs.writeFileSync(path.join(__dirname, `reports/batch-${batch}.evidence.json`), JSON.stringify(evidence, null, 2));
    console.log(batch, items.length);
}
