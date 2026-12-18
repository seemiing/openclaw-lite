const fs = require('fs'), path = require('path'), ts = require('typescript');
const root = path.resolve(__dirname, '../..');
const rel = p => path.relative(root, p).replaceAll('\\', '/');
function walk(dir) { return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => ['node_modules', '.git', 'dist', '.agents', '.codex', '.aws'].includes(e.name) || path.join(dir, e.name) === __dirname ? [] : e.isSymbolicLink() ? [] : e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]); }
const files = walk(root);
const source = files.filter(f => /\.[cm]?[jt]sx?$/.test(f));
const cfg = ts.readConfigFile(path.join(root, 'tsconfig.json'), ts.sys.readFile);
if (cfg.error)
    throw Error(ts.flattenDiagnosticMessageText(cfg.error.messageText, ' '));
const parsed = ts.parseJsonConfigFileContent(cfg.config, ts.sys, root);
const options = { ...parsed.options, allowJs: true, noEmit: true, noResolve: true, noLib: true, types: [] };
function program() { return ts.createProgram(source, options); }
const textCache = new Map();
function texts(terms, excluded = []) { const patterns = terms.filter(Boolean).map(t => new RegExp('(?<![A-Za-z0-9_])' + [...t].map(c => '\\^$.*+?()[]{}|'.includes(c) ? '\\' + c : c).join('') + '(?![A-Za-z0-9_])')); let out = []; for (const f of files) {
    const r = rel(f);
    if (excluded.some(d => r === d || r.startsWith(d + '/')) || !/\.(?:[cm]?[jt]sx?|json|ya?ml|md|sh|toml)$/.test(f))
        continue;
    let lines = textCache.get(f);
    if (!lines) {
        lines = fs.readFileSync(f, 'utf8').split('\n');
        textCache.set(f, lines);
    }
    lines.forEach((s, i) => { if (patterns.some(p => p.test(s)))
        out.push({ file: r, line: i + 1, text: s.trim(), label: 'text match, unverified' }); });
} return out; }
module.exports = { fs, path, ts, root, rel, files, source, options, program, texts };
