# Code map và tác động xóa OpenClaw

Chạy từ thư mục gốc snapshot, không cần mạng hoặc cài thêm dependency:

```sh
node --max-old-space-size=24576 openstar/codemap/graph.cjs
node --max-old-space-size=24576 openstar/codemap/impact.cjs extensions/anthropic > openstar/codemap/impact-result.json
node --max-old-space-size=24576 openstar/codemap/impact.cjs 'packages/retry/src/index.ts#computeBackoff' > openstar/codemap/symbol-result.json
node openstar/codemap/reports.cjs
```

Tên symbol phải tồn tại trong file; công cụ báo lỗi nếu không tìm thấy. Đường dẫn đầu vào tương đối với gốc repo, kể cả khi chạy từ thư mục khác. Dùng Node có đủ RAM; heap mặc định 4 GB đã không đủ cho snapshot này.

- `graph.json`: dependency-cruiser, gồm src/packages/extensions, import tĩnh, re-export, type-only và dynamic import có chuỗi cố định; tsconfig paths được đọc từ gốc.
- `overview.md`: Mermaid cấp thư mục, tránh đồ thị hàng chục nghìn file.
- `impact.cjs`: TypeScript Program/checker, theo alias và symbol identity; trả tên, file, dòng, importer trực tiếp và closure bắc cầu. `transitiveReferences` lần theo symbol của hàm chứa reference (ứng viên caller theo lexical scope); không phải trace chạy thực tế. `transitiveFiles` là phụ thuộc module, đặc biệt với file#symbol có thể dư kết quả.
- `reports/batch-*.md`: báo cáo tiếng Việt; JSON evidence đi kèm chứa toàn bộ text match và importer, không cắt danh sách.

Text match là tìm chuỗi trong source, manifest, package.json, build scripts, YAML, shell và tài liệu; luôn mang nhãn **text match, unverified**. Tên ngắn có thể trùng nhiều chỗ. Quét không đọc node_modules, dist, .git, .agents, .codex, .aws hoặc symlink. Không bao gồm binary hoặc dependency ngoài snapshot.

Chưa xác minh: build toàn repo, runtime/plugin dispatch, request 9router, dynamic import ghép chuỗi, reflection, callback/DI và SDK tải gián tiếp. Thiếu type bên ngoài có thể làm thiếu reference. Các dependency `couldNotResolve` trong graph.json cần kiểm tra riêng. Không khẳng định công cụ liệt kê tuyệt đối mọi caller khi chạy. Việc gỡ dependency chỉ được đề xuất nếu không còn import trong phần giữ lại; vẫn phải kiểm tra loader và cấu hình. Giữ ollama, openrouter và toàn bộ transport openai-completions cần cho 9router.

TypeScript dùng noResolve/noLib và types rỗng để tránh nạp thư viện ngoài snapshot. Các file nguồn trong repo vẫn có trong Program; type suy ra từ dependency ngoài có thể không đầy đủ. Lượt chạy toàn repo cũng vượt 12 GB; lệnh trên cấp tối đa 24 GB.

Để giảm RAM, impact quét import bằng TypeScript preProcessFile trước, tính closure ngược rồi tạo Program cho các file liên quan. Các reference qua module trung gian có trong closure; import được tạo hoàn toàn lúc runtime vẫn chỉ có thể xuất hiện dưới dạng text match. Reporter tùy chỉnh của dependency-cruiser bỏ metadata cycle/summary, giữ mọi cạnh module; bỏ phân tích rule không dùng để tránh chi phí tìm vòng lặp toàn repo.

## Kết quả kiểm tra snapshot

Đồ thị: 49.398 module, 10.950 cạnh dynamic import, 28.608 cạnh `couldNotResolve`. Trong đó 971 cạnh có tên `@openclaw/*`, gồm các package không có source workspace như fs-safe/proc-safe; không tự coi các cạnh này là lỗi do gỡ plugin. JSON được rút gọn metadata, không bỏ cạnh import.

Đã chạy impact cho `extensions/imap` và `extensions/imap/src/config.ts#resolveImapConfig`: truy vấn symbol tìm được 12 reference trực tiếp và 15 cạnh importer. Các ví dụ JSON được lưu cạnh script. Truy vấn package dùng rộng `packages/retry` vượt heap 12 GB; chưa xác minh hoàn thành truy vấn đó. Cấp thêm RAM không bảo đảm mọi truy vấn lớn sẽ chạy được. Chưa chạy build hoặc test suite OpenClaw.
