# Tác động gỡ batch channels

| Plugin | Import từ phần giữ lại | Text match | Đánh giá |
|---|---:|---:|---|
| a2a | 0 (0 ngoài test) | 74 | Chưa thấy cạnh import; kiểm tra loader/config |
| buzz | 0 (0 ngoài test) | 76 | Chưa thấy cạnh import; kiểm tra loader/config |
| clickclack | 0 (0 ngoài test) | 196 | Chưa thấy cạnh import; kiểm tra loader/config |
| discord | 6 (4 ngoài test) | 5882 | Có cạnh import bị đứt |
| feishu | 0 (0 ngoài test) | 603 | Chưa thấy cạnh import; kiểm tra loader/config |
| googlechat | 0 (0 ngoài test) | 214 | Chưa thấy cạnh import; kiểm tra loader/config |
| imap | 0 (0 ngoài test) | 31 | Chưa thấy cạnh import; kiểm tra loader/config |
| imessage | 0 (0 ngoài test) | 516 | Chưa thấy cạnh import; kiểm tra loader/config |
| irc | 0 (0 ngoài test) | 157 | Chưa thấy cạnh import; kiểm tra loader/config |
| line | 0 (0 ngoài test) | 13343 | Chưa thấy cạnh import; kiểm tra loader/config |
| matrix | 7 (4 ngoài test) | 3585 | Có cạnh import bị đứt |
| mattermost | 2 (0 ngoài test) | 321 | Có cạnh import bị đứt |
| msteams | 0 (0 ngoài test) | 392 | Chưa thấy cạnh import; kiểm tra loader/config |
| nextcloud-talk | 0 (0 ngoài test) | 121 | Chưa thấy cạnh import; kiểm tra loader/config |
| nostr | 0 (0 ngoài test) | 154 | Chưa thấy cạnh import; kiểm tra loader/config |
| qa-channel | 7 (0 ngoài test) | 645 | Có cạnh import bị đứt |
| raft | 0 (0 ngoài test) | 16 | Chưa thấy cạnh import; kiểm tra loader/config |
| reef | 0 (0 ngoài test) | 468 | Chưa thấy cạnh import; kiểm tra loader/config |
| signal | 0 (0 ngoài test) | 53420 | Chưa thấy cạnh import; kiểm tra loader/config |
| slack | 4 (2 ngoài test) | 3327 | Có cạnh import bị đứt |
| sms | 0 (0 ngoài test) | 93 | Chưa thấy cạnh import; kiểm tra loader/config |
| synology-chat | 0 (0 ngoài test) | 88 | Chưa thấy cạnh import; kiểm tra loader/config |
| telegram | 0 (0 ngoài test) | 8138 | Chưa thấy cạnh import; kiểm tra loader/config |
| tlon | 0 (0 ngoài test) | 72 | Chưa thấy cạnh import; kiểm tra loader/config |
| twitch | 0 (0 ngoài test) | 137 | Chưa thấy cạnh import; kiểm tra loader/config |
| whatsapp | 15 (8 ngoài test) | 2112 | Có cạnh import bị đứt |
| x | 0 (0 ngoài test) | 12587 | Chưa thấy cạnh import; kiểm tra loader/config |
| zalo | 0 (0 ngoài test) | 154 | Chưa thấy cạnh import; kiểm tra loader/config |
| zalouser | 0 (0 ngoài test) | 98 | Chưa thấy cạnh import; kiểm tra loader/config |

Snapshot theo yêu cầu: 0759e2de9e6. Không xóa file. Phân tích tĩnh gồm test; các cạnh giữa hai thư mục cùng bị gỡ không phải blocker cho phần giữ lại. Không chạy build/runtime; unresolved dependencies và import tính toán có thể làm thiếu kết quả. Xem graph.json và batch-channels.evidence.json.


## a2a

Thư mục: `extensions/a2a`. Manifest: channels=["a2a"], providers=[].

Không phát hiện import tĩnh từ phần giữ lại; điều này không bảo đảm build/runtime an toàn. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

Không phát hiện.

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:140: | Agent or task flow      | a2a, acpx, advisor, llm-task, mcp-events, raft, reef                                               |
- extensions/ICON_SOURCES.md:13: | a2a                    | [First-party source](https://a2a-protocol.org/latest/assets/a2a_logo/icon/color/SVG/a2a_icon_color.svg)                                                                                                              
- extensions/qa-lab/src/providers/mock-openai/mock-openai-contracts.ts:246: export const QA_A2A_MESSAGE_TOOL_MIRROR_PROMPT_RE = /qa a2a message-tool mirror check/i;
- extensions/qa-lab/src/providers/mock-openai/server.test.ts:2629: qa a2a message-tool mirror check. sessionKey="${sessionKey}". exact marker: \${marker}\,
- scripts/lib/bundled-runtime-sidecar-paths.json:2: "dist/extensions/a2a/runtime-api.js",
- scripts/perf/prompt-cache-drops-measure.ts:24: import { runSessionsSendA2AFlow } from "../../src/agents/tools/sessions-send-tool.a2a.js";
- scripts/qa/maturity-inventory.mts:41: ["a2a", "app-sdk"],
- src/agents/bash-tools.exec-host-node.integration.test.ts:78: { pluginId: "a2a", source: "test", plugin: createChannelTestPluginBase({ id: "a2a" }) },
- src/agents/bash-tools.exec-host-node.integration.test.ts:784: { channel: "a2a", decision: "allow-always" },
- src/agents/bash-tools.exec-host-node.integration.test.ts:818: turnSourceChannel: "a2a",
- src/agents/embedded-agent-message-tool-source-reply.test.ts:305: { action: "send", channel: "qa-channel", target: "qa-a2a-requester", message: "reply" },
- src/agents/openclaw-tools.sessions-timeout.test-support.ts:55: origin === "session:a2a-send" ? () => continuationWork.run(true, run) : run,
- src/agents/openclaw-tools.sessions-timeout.test-support.ts:58: if (options.trackAllWork || origin === "session:a2a-send") {
- src/agents/openclaw-tools.sessions-visibility.test.ts:33: it("keeps same-agent history accessible but denies cross-agent history when a2a is explicitly disabled", async () => {
- src/agents/tools/sessions-history-tool.anchor-budget.test.ts:187: transport: { channel: "a2a", messageId: "inbound-42" },
- src/agents/tools/sessions-send-reply-flow.ts:33: import { runSessionsSendA2AFlow } from "./sessions-send-tool.a2a.js";
- src/agents/tools/sessions-send-reply-flow.ts:202: "session:a2a-send",
- src/agents/tools/sessions-send-tool.a2a.test.ts:7: import { runSessionsSendA2AFlow } from "./sessions-send-tool.a2a.js";
- src/agents/tools/sessions-send-tool.admission.test.ts:60: import { runSessionsSendA2AFlow } from "./sessions-send-tool.a2a.js";
- src/agents/tools/sessions-send-tool.admission.test.ts:65: vi.mock("./sessions-send-tool.a2a.js", () => ({
- src/agents/tools/sessions-send-tool.admission.test.ts:210: typeof import("./sessions-send-tool.a2a.js")
- src/agents/tools/sessions-send-tool.admission.test.ts:211: >("./sessions-send-tool.a2a.js");
- src/agents/tools/sessions.test.ts:40: type A2AFlow = typeof import("./sessions-send-tool.a2a.js").runSessionsSendA2AFlow;
- src/agents/tools/sessions.test.ts:65: vi.mock("./sessions-send-tool.a2a.js", () => ({
- src/agents/tools/sessions.test.ts:481: a2a: boolean;
- src/agents/tools/sessions.test.ts:486: { case: "unique name", names: ["Nova"], a2a: true, hint: novaHint },
- src/agents/tools/sessions.test.ts:487: { case: "non-Latin name", names: ["Ника"], a2a: true, hint: novaHint.replace("Nova", "Ника") },
- src/agents/tools/sessions.test.ts:488: { case: "shared name", names: ["Nova", "nova"], a2a: true, hint: "" },
- src/agents/tools/sessions.test.ts:489: { case: "A2A off", names: ["Nova"], a2a: false, hint: "" },
- src/agents/tools/sessions.test.ts:490: { case: "send denied", names: ["Nova"], a2a: true, send: [], hint: "" },
- src/agents/tools/sessions.test.ts:491: { case: "self visibility", names: ["Nova"], a2a: true, visibility: "self", hint: "" },
- src/agents/tools/sessions.test.ts:495: a2a: true,
- src/agents/tools/sessions.test.ts:503: async ({ names, a2a, hint, send, visibility }) => {
- src/agents/tools/sessions.test.ts:510: ...createAllSessionsConfig(visibility ? { visibility } : {}, a2a),
- src/auto-reply/reply/followup-delivery.channel.test.ts:25: pluginId: "a2a",

Còn 39 dòng trong evidence JSON.

## buzz

Thư mục: `extensions/buzz`. Manifest: channels=["buzz"], providers=[].

Không phát hiện import tĩnh từ phần giữ lại; điều này không bảo đảm build/runtime an toàn. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

Không phát hiện.

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:142: | Chat and meetings       | buzz, clickclack, feishu, irc, nostr, sms, synology-chat, tlon, zoom-meetings                  |
- extensions/ICON_SOURCES.md:35: | buzz                   | [source](https://raw.githubusercontent.com/block/buzz/main/mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-1024x1024@1x.png)                                                                           
- extensions/qa-lab/src/coverage-report.test.ts:420: ["buzz", "channel-canary"],
- extensions/qa-lab/src/gateway-log-redaction.test.ts:41: channels.buzz.authTag: ${authTag},
- extensions/qa-lab/src/gateway-log-redaction.test.ts:42: 'channels.buzz.authTag: [\n  "auth",\n  "pubkey",\n  "conditions",\n  "signature"\n]',
- extensions/qa-lab/src/gateway-log-redaction.test.ts:43: "channels.buzz.authTag: [\n  'auth',\n  'pubkey',\n  'conditions',\n  'escaped\\'signature'\n]",
- extensions/qa-lab/src/lab-server.test.ts:419: channel: "buzz",
- extensions/qa-lab/src/lab-server.test.ts:426: { id: "channel-canary", declaredChannel: null, effectiveChannel: "buzz" },
- extensions/qa-lab/src/lab-server.test.ts:429: launch: { channelDriver: "live", channelId: "buzz", scenarioIds: ["channel-canary"] },
- extensions/qa-lab/src/live-transports/shared/scenario-selection.test.ts:173: channelId: "buzz",
- extensions/qa-lab/src/live-transports/shared/scenario-selection.test.ts:197: "selected QA scenario(s) do not match the current QA lane: channel-canary (channel=qa-channel|telegram|buzz|msteams)",
- extensions/qa-lab/src/profile-evidence-sharding.test.ts:24: ["buzz", false, false],
- extensions/qa-lab/web/src/app.browser.test-support.ts:87: channels: ["buzz", "matrix", "telegram"],
- package.json:320: "!dist/extensions/buzz/**",
- scripts/github/validate-release-suite-filters.sh:84: qa-live-buzz|qa-buzz|buzz|\
- scripts/lib/ci-policy-test-watch.mts:1429: "extensions/buzz/openclaw.plugin.json",
- scripts/lib/ci-policy-test-watch.mts:1430: "extensions/buzz/src/config-schema.ts",
- scripts/lib/ci-policy-test-watch.mts:1431: "extensions/buzz/src/target.ts",
- scripts/lib/ci-proof-test-inventory.mts:176: "extensions/buzz/src/buzz-bus.lifecycle.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:177: "extensions/buzz/src/config-schema.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:178: "extensions/buzz/src/gateway.cold-start-recovery.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:179: "extensions/buzz/src/setup-surface.test.ts",
- scripts/lib/ci-test-tier-policy.mts:178: "extensions/buzz/src/buzz-bus.history-catchup.test.ts",
- scripts/lib/ci-test-tier-policy.mts:179: "extensions/buzz/src/buzz-bus.socket.test.ts",
- scripts/lib/official-external-channel-catalog.json:4: {"name":"@openclaw/buzz","version":"2026.12.10","description":"Connect OpenClaw agents to Buzz rooms","source":"official","kind":"channel","openclaw":{"channelConfigs":{"buzz":{"label":"Buzz","description":"Connect OpenClaw agents to Buzz t
- scripts/qa/maturity-inventory.mts:14: "buzz",
- src/auto-reply/reply/session.test.ts:1705: allowFrom: { "*": ["*"], buzz: [] },
- src/auto-reply/reply/session.test.ts:1711: allowFrom: { buzz: ["guest"] },
- src/auto-reply/reply/session.test.ts:1757: : "buzz";
- src/channels/bundled-channel-ids.generated.ts:18: channelId: "buzz",
- src/channels/bundled-channel-registration.generated.ts:15: channelId: "buzz",
- src/channels/plugins/contracts/test-helpers/surface-contract-registry.ts:28: "buzz",
- src/commands/doctor/shared/legacy-config-migrations.runtime.retired.test.ts:315: channels: { buzz: {}, custom: { enabled: true } },
- src/commands/doctor/shared/legacy-config-migrations.runtime.retired.test.ts:317: expect(result.raw).toHaveProperty("channels.buzz.responsePrefix", "[bot]");
- src/commands/doctor/shared/legacy-config-migrations.runtime.tier-eval.ts:182: "buzz",

Còn 41 dòng trong evidence JSON.

## clickclack

Thư mục: `extensions/clickclack`. Manifest: channels=["clickclack"], providers=[].

Không phát hiện import tĩnh từ phần giữ lại; điều này không bảo đảm build/runtime an toàn. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

Không phát hiện.

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:142: | Chat and meetings       | buzz, clickclack, feishu, irc, nostr, sms, synology-chat, tlon, zoom-meetings                  |
- extensions/ICON_SOURCES.md:42: | clickclack             | [source](https://clack.openclaw.ai) · inline first-party favicon SVG                                                                                                                                                 
- extensions/policy/src/doctor/register.ingress-and-secrets.test-utils.ts:273: ["clickclack", { baseUrl: "https://app.clickclack.chat", workspace: "wsp_1", token: "ccb" }],
- extensions/policy/src/policy-state-ingress.ts:94: clickclack: [["baseUrl", "workspace", "token"]],
- package.json:327: "!dist/extensions/clickclack/**",
- package.json:445: "docs/plugins/reference/clickclack.md",
- scripts/e2e/docker-selected-plugins.sh:16: SELECTED_PLUGINS="${OPENCLAW_DOCKER_SELECTED_PLUGINS:-slack,msteams clickclack,slack,whatsapp}"
- scripts/e2e/lib/docker-selected-plugins/assertions.mjs:24: clickclack: {
- scripts/e2e/lib/docker-selected-plugins/assertions.mjs:88: for (const pluginId of ["clickclack", "slack", "whatsapp"]) {
- scripts/e2e/lib/docker-selected-plugins/assertions.mjs:97: clickclack: ["ws"],
- scripts/e2e/lib/docker-selected-plugins/scenario.sh:14: ["clickclack", "slack", "msteams", "whatsapp"].map((id) => [id, { enabled: true }]),
- scripts/e2e/lib/docker-selected-plugins/scenario.sh:23: for plugin_id in clickclack slack msteams whatsapp clawrouter; do
- scripts/e2e/lib/release-scenarios/setup.sh:58: node scripts/e2e/lib/release-user-journey/clickclack-fixture.mjs >"$CLICKCLACK_SERVER_LOG" 2>&1 &
- scripts/e2e/lib/release-upgrade-user-journey/scenario.sh:12: CLICKCLACK_TEST_TOKEN="clickclack-release-upgrade-token"
- scripts/e2e/lib/release-upgrade-user-journey/scenario.sh:37: CLICKCLACK_PLUGIN_INSTALL_LOG "$LOG_DIR/clickclack-plugin-install.log" \
- scripts/e2e/lib/release-upgrade-user-journey/scenario.sh:38: CLICKCLACK_OUTBOUND_JSON "$LOG_DIR/clickclack-outbound.json" \
- scripts/e2e/lib/release-upgrade-user-journey/scenario.sh:39: CLICKCLACK_SERVER_LOG "$LOG_DIR/clickclack-server.log" \
- scripts/e2e/lib/release-upgrade-user-journey/scenario.sh:41: CLICKCLACK_STATE "$scenario_tmp/clickclack.json"
- scripts/e2e/lib/release-upgrade-user-journey/scenario.sh:43: CLICKCLACK_OUTBOUND_ERR="$LOG_DIR/clickclack-outbound.err"
- scripts/e2e/lib/release-upgrade-user-journey/scenario.sh:96: clickclackEnabled: config.channels?.clickclack?.enabled ?? null,
- scripts/e2e/lib/release-upgrade-user-journey/scenario.sh:98: clickclackPluginEnabled: config.plugins?.entries?.clickclack?.enabled ?? null,
- scripts/e2e/lib/release-upgrade-user-journey/scenario.sh:174: clickclack_plugin_dir="$(mktemp -d "$scenario_tmp/clickclack-plugin.XXXXXX")"
- scripts/e2e/lib/release-upgrade-user-journey/scenario.sh:175: node scripts/e2e/lib/release-user-journey/write-clickclack-plugin.mjs "$clickclack_plugin_dir"
- scripts/e2e/lib/release-upgrade-user-journey/scenario.sh:178: node scripts/e2e/lib/release-user-journey/assertions.mjs configure-clickclack "http://127.0.0.1:$CLICKCLACK_PORT"
- scripts/e2e/lib/release-upgrade-user-journey/scenario.sh:181: node scripts/e2e/lib/release-user-journey/assertions.mjs assert-channel-configured clickclack "$STATUS_JSON"
- scripts/e2e/lib/release-upgrade-user-journey/scenario.sh:183: --channel clickclack \
- scripts/e2e/lib/release-upgrade-user-journey/scenario.sh:187: node scripts/e2e/lib/release-user-journey/assertions.mjs assert-clickclack-state outbound "$CLICKCLACK_STATE" "release upgrade outbound"
- scripts/e2e/lib/release-upgrade-user-journey/scenario.sh:211: node scripts/e2e/lib/release-user-journey/assertions.mjs wait-clickclack-socket "http://127.0.0.1:$CLICKCLACK_PORT" 45
- scripts/e2e/lib/release-upgrade-user-journey/scenario.sh:212: node scripts/e2e/lib/release-user-journey/assertions.mjs post-clickclack-inbound "http://127.0.0.1:$CLICKCLACK_PORT" "Return marker $SUCCESS_MARKER"
- scripts/e2e/lib/release-upgrade-user-journey/scenario.sh:213: node scripts/e2e/lib/release-user-journey/assertions.mjs wait-clickclack-reply "$CLICKCLACK_STATE" "$SUCCESS_MARKER" 45
- scripts/e2e/lib/release-user-journey/assertions.mjs:241: clickclack: {
- scripts/e2e/lib/release-user-journey/assertions.mjs:242: ...cfg.plugins?.entries?.clickclack,
- scripts/e2e/lib/release-user-journey/assertions.mjs:245: ...cfg.plugins?.entries?.clickclack?.llm,
- scripts/e2e/lib/release-user-journey/assertions.mjs:255: clickclack: {
- scripts/e2e/lib/release-user-journey/assertions.mjs:256: ...cfg.channels?.clickclack,

Còn 161 dòng trong evidence JSON.

## discord

Thư mục: `extensions/discord`. Manifest: channels=["discord"], providers=[].

Build có nguy cơ lỗi do import tới file bị xóa; runtime lỗi nếu đường dẫn đó được thực thi. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ hoặc chuyển các import dưới đây và cập nhật test tương ứng; gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

- `extensions/qa-lab/src/live-transports/discord/discord-live.runtime.ts:9` → `extensions/discord/api.ts`
- `extensions/qa-lab/src/live-transports/discord/channel-e2e.ts:6` → `extensions/discord/api.ts`
- `extensions/qa-lab/src/live-transports/discord/channel-e2e-doctor.ts:1` → `extensions/discord/api.ts`
- `extensions/qa-lab/src/live-transports/discord/discord-transcripts-authorization.runtime.ts:4` → `extensions/discord/api.ts`
- `extensions/qa-lab/src/crabline-discord-thread-delivery.test.ts:1` → `extensions/discord/channel-plugin-api.ts`
- `extensions/qa-lab/src/live-transports/discord/discord-live.runtime.test.ts:3` → `extensions/discord/api.ts`

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:92: | discord                | [simple-icons@16.31.0](https://www.npmjs.com/package/simple-icons/v/16.31.0) | discord.svg        |
- extensions/ICON_SOURCES.md:60: | discord                | [Licensed brand geometry](discord/assets/activity.svg)                                                                                                                                                               
- extensions/active-memory/query.ts:89: !/^(source: external|---|untrusted discord message body)$/i.test(line) &&
- extensions/codex/src/app-server/event-projector.assistant.test.ts:609: messageChannel: "discord",
- extensions/codex/src/app-server/event-projector.assistant.test.ts:610: messageProvider: "discord-voice",
- extensions/codex/src/app-server/event-projector.assistant.test.ts:616: sourceChannel: "discord",
- extensions/codex/src/app-server/event-projector.assistant.test.ts:629: sourceChannel: "discord",
- extensions/codex/src/app-server/event-projector.assistant.test.ts:635: expect(userMessage.provenance).toEqual({ kind: "external_user", sourceChannel: "discord" });
- extensions/codex/src/app-server/native-subagent-monitor.custody.test.ts:701: requesterSessionKey: "agent:main:discord:channel:C123",
- extensions/codex/src/app-server/native-subagent-monitor.test-support.ts:251: requesterSessionKey: "agent:main:discord:channel:C123",
- extensions/codex/src/app-server/native-subagent-monitor.test-support.ts:258: export function createCompletionScope(requesterSessionKey = "agent:main:discord:channel:C123") {
- extensions/codex/src/app-server/native-subagent-monitor.test-support.ts:283: requesterSessionKey = "agent:main:discord:channel:C123",
- extensions/codex/src/app-server/native-subagent-monitor.test.ts:569: requesterSessionKey: "agent:main:discord:channel:C123",
- extensions/codex/src/app-server/run-attempt.agent-end-context.test.ts:54: params.messageChannel = "discord";
- extensions/codex/src/app-server/run-attempt.agent-end-context.test.ts:154: params.messageChannel = "discord";
- extensions/codex/src/app-server/run-attempt.hooks.test.ts:678: params.messageChannel = "discord";
- extensions/codex/src/app-server/run-attempt.hooks.test.ts:679: params.messageProvider = "discord";
- extensions/codex/src/app-server/sandbox-exec-server-node-relay.test.ts:377: "https://discord.com/",
- extensions/codex/src/app-server/side-question.test.ts:143: messageChannel: "discord",
- extensions/codex/src/app-server/side-question.test.ts:144: messageProvider: "discord-voice",
- extensions/codex/src/app-server/side-question.test.ts:423: messageChannel: "discord",
- extensions/codex/src/app-server/side-question.test.ts:424: messageProvider: "discord-voice",
- extensions/codex/src/app-server/side-question.test.ts:425: chatId: "discord-native-room",
- extensions/codex/src/app-server/side-question.test.ts:525: messageProvider: "discord",
- extensions/codex/src/app-server/side-question.test.ts:526: toolPolicyMessageProvider: "discord-voice",
- extensions/codex/src/app-server/side-question.test.ts:528: nativeChannelId: "discord-native-room",
- extensions/codex/src/app-server/side-question.test.ts:1218: currentChannelId: "discord:voice-room",
- extensions/codex/src/app-server/side-question.test.ts:1283: paramsForRun: { messageChannel: "discord", messageProvider: "discord-voice" },
- extensions/codex/src/commands.detach.test.ts:364: : "agent:main:discord:ordinary-source";
- extensions/codex/src/commands.detach.test.ts:366: ? "agent:main:discord:ordinary-destination"
- extensions/codex/src/commands.detach.test.ts:853: const second = makeTarget("second", "discord", "two", "thread-222");
- extensions/codex/src/conversation-binding.test-helpers.ts:70: conversation: { channel: "discord", accountId: "default", conversationId: "channel:1" },
- extensions/codex/src/conversation-binding.test.ts:1401: channel: "discord",
- extensions/codex/src/conversation-binding.test.ts:1409: { channel: "discord", conversationId: "channel-1" },
- extensions/codex/src/conversation-binding.test.ts:1427: channel: "discord",

Còn 5847 dòng trong evidence JSON.

## feishu

Thư mục: `extensions/feishu`. Manifest: channels=["feishu"], providers=[].

Không phát hiện import tĩnh từ phần giữ lại; điều này không bảo đảm build/runtime an toàn. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

Không phát hiện.

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:142: | Chat and meetings       | buzz, clickclack, feishu, irc, nostr, sms, synology-chat, tlon, zoom-meetings                  |
- extensions/ICON_SOURCES.md:69: | feishu                 | [source](https://apps.apple.com/us/app/id1452166623) · [asset](https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/cf/3b/4b/cf3b4bfd-c931-be3a-0f27-73c87203d5f7/AppIcon-0-0-1x_U007epad-0-0-0-1-0-0-85-220.png/512
- extensions/active-memory/index.test.ts:1411: sessionKey: "agent:main:feishu:group:oc_threaded_group:thread:topic42",
- extensions/active-memory/index.test.ts:1412: messageProvider: "feishu",
- extensions/active-memory/index.test.ts:1413: channelId: "feishu",
- extensions/policy/src/doctor/register.ingress-and-secrets.test-utils.ts:237: feishu: {
- extensions/policy/src/doctor/register.ingress-and-secrets.test-utils.ts:256: channel: "feishu",
- extensions/policy/src/doctor/register.ingress-and-secrets.test-utils.ts:266: ocPath: "oc://openclaw.config/channels/feishu/requireMention",
- extensions/policy/src/doctor/register.ingress-and-secrets.test-utils.ts:275: ["feishu", { appId: "cli_a", appSecret: "secret" }],
- extensions/policy/src/doctor/register.ingress-and-secrets.test-utils.ts:853: feishu: {
- extensions/policy/src/doctor/register.ingress-and-secrets.test-utils.ts:854: encryptKey: { source: "exec", provider: "rogue", id: "feishu/encrypt-key" },
- extensions/policy/src/doctor/register.ingress-and-secrets.test-utils.ts:866: ocPath: "oc://openclaw.config/channels/feishu/encryptKey",
- extensions/policy/src/doctor/register.ingress-and-secrets.test-utils.ts:870: ocPath: "oc://openclaw.config/channels/feishu/encryptKey",
- extensions/policy/src/policy-state-ingress.ts:24: const OPEN_GROUPS_DEFAULT_TO_NO_MENTION_CHANNELS = new Set(["feishu", "qa-channel"]);
- extensions/policy/src/policy-state-ingress.ts:95: feishu: [["appId", "appSecret"]],
- extensions/qa-lab/src/crabline-feishu-wire.test.ts:12: fileURLToPath(new URL("../test-fixtures/crabline-feishu-wire.mjs", import.meta.url)),
- extensions/qa-lab/src/scorecard-taxonomy.test.ts:230: .find((entry) => entry.coverageIds.includes("regional-channels.feishu-bot-websocket"))!;
- extensions/qa-lab/test-fixtures/crabline-feishu-wire.mjs:4: new URL("./servers/feishu-wire.js", entry).href
- package.json:343: "!dist/extensions/feishu/**",
- scripts/check-no-raw-channel-fetch.mts:25: bundledPluginCallsite("feishu", "src/monitor.webhook.test-helpers.ts", 25),
- scripts/check-session-accessor-boundary.mts:110: "extensions/feishu/src/reasoning-preview.ts",
- scripts/check-webhook-auth-body-order.mts:15: bundledPluginFile("feishu", "src/monitor.transport.ts"),
- scripts/check-webhook-auth-body-order.mts:21: bundledPluginCallsite("feishu", "src/monitor.transport.ts", 199),
- scripts/e2e/lib/upgrade-survivor/assertions.mjs:334: ? ["discord", "feishu", "telegram", "whatsapp"]
- scripts/e2e/lib/upgrade-survivor/assertions.mjs:617: if (coverage && acceptsIntent(coverage, "feishu-channel")) {
- scripts/e2e/lib/upgrade-survivor/assertions.mjs:618: assert(pluginAllow.includes("feishu"), "feishu plugin allow entry missing");
- scripts/e2e/lib/upgrade-survivor/assertions.mjs:713: if (coverage && acceptsIntent(coverage, "feishu-channel")) {
- scripts/e2e/lib/upgrade-survivor/assertions.mjs:714: const feishu = config.channels?.feishu;
- scripts/e2e/lib/upgrade-survivor/assertions.mjs:715: assert(feishu?.enabled === true, "feishu enabled flag changed");
- scripts/e2e/lib/upgrade-survivor/assertions.mjs:716: assert(feishu?.connectionMode === "webhook", "feishu connection mode changed");
- scripts/e2e/lib/upgrade-survivor/assertions.mjs:717: assert(feishu?.defaultAccount === "default", "feishu default account changed");
- scripts/e2e/lib/upgrade-survivor/assertions.mjs:718: assert(feishu?.accounts?.default?.appId === "cli_upgrade_survivor", "feishu account changed");
- scripts/e2e/lib/upgrade-survivor/assertions.mjs:720: feishu.groups?.oc_upgrade_survivor?.requireMention === true,
- scripts/e2e/lib/upgrade-survivor/assertions.mjs:721: "feishu group mention policy changed",
- scripts/e2e/lib/upgrade-survivor/assertions.mjs:1845: const reviewed = new Set(["acpx", "brave", "codex", "discord", "feishu", "matrix", "whatsapp"]);

Còn 568 dòng trong evidence JSON.

## googlechat

Thư mục: `extensions/googlechat`. Manifest: channels=["googlechat"], providers=[].

Không phát hiện import tĩnh từ phần giữ lại; điều này không bảo đảm build/runtime an toàn. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

Không phát hiện.

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:97: | googlechat             | [simple-icons@16.31.0](https://www.npmjs.com/package/simple-icons/v/16.31.0) | googlechat.svg     |
- extensions/ICON_SOURCES.md:80: | googlechat             | [source](https://apps.apple.com/us/app/id1163852619) · [asset](https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/9b/cc/a1/9bcca184-129f-732b-563f-1c34a9062221/chat_2026_ios-0-0-1x_U007epad-0-0-0-1-0-0-sRGB-0-8
- extensions/policy/src/policy-state-ingress.ts:14: "googlechat",
- extensions/policy/src/policy-state-tool-posture.ts:210: googlechat: ["serviceAccount", "serviceAccountFile"],
- package.json:348: "!dist/extensions/googlechat/**",
- scripts/check-channel-agnostic-boundaries.mts:53: "googlechat",
- scripts/check-no-raw-channel-fetch.mts:28: bundledPluginCallsite("googlechat", "src/auth.ts", 83),
- scripts/check-webhook-auth-body-order.mts:16: bundledPluginFile("googlechat", "src/monitor.ts"),
- scripts/control-ui-mock-channels.ts:9: { id: "googlechat", label: "Google Chat", detailLabel: "Chat API" },
- scripts/control-ui-mock-plugins.ts:279: "googlechat",
- scripts/control-ui-mock-plugins.ts:373: ["googlechat", { source: { kind: "bundled" }, declared: { channels: ["googlechat"] } }],
- scripts/generate-plugin-inventory-doc.mts:60: "googlechat",
- scripts/generate-plugin-inventory-doc.mts:175: ["googlechat", "Google Chat"],
- scripts/lib/ci-proof-test-inventory.mts:387: "extensions/googlechat/src/api.fetchok.transport.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:388: "extensions/googlechat/src/google-auth.fetchok.transport.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:389: "extensions/googlechat/src/sender-authority.transport.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:390: "extensions/googlechat/src/setup.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:391: "extensions/googlechat/src/targets.outbound-session.test.ts",
- scripts/lib/ci-test-tier-policy.mts:234: "extensions/googlechat/src/monitor-ingress.test.ts",
- scripts/lib/official-external-channel-catalog.json:8: {"name":"@openclaw/googlechat","version":"2026.12.10","description":"OpenClaw Google Chat channel plugin for spaces and direct messages.","source":"official","kind":"channel","openclaw":{"channel":{"id":"googlechat","configuredState":{"env"
- scripts/lib/optional-bundled-clusters.mjs:5: "googlechat",
- scripts/lib/type-assertion-guard-scope.mjs:66: "extensions/googlechat/src/approval-native.ts",
- scripts/qa/maturity-inventory.mts:43: ["googlechat", "google-chat"],
- scripts/qa/render-maturity-docs.ts:170: googlechat: "Google Chat",
- scripts/test-projects.test-support.mts:780: "extensions/googlechat/src/format.test.ts",
- scripts/write-cli-startup-metadata.ts:36: "googlechat",
- src/agents/embedded-agent-message-tool-source-reply.test.ts:187: channel: "googlechat",
- src/agents/embedded-agent-message-tool-source-reply.test.ts:191: results: [{ channel: "googlechat", to: "space-1", ...entry }],
- src/agents/embedded-agent-message-tool-source-reply.test.ts:206: channel: "googlechat",
- src/agents/embedded-agent-message-tool-source-reply.test.ts:259: channel: "googlechat",
- src/agents/embedded-agent-subscribe.handlers.tools.test.ts:2038: channel: "googlechat",
- src/agents/embedded-agent-subscribe.handlers.tools.test.ts:2055: channel: "googlechat",
- src/agents/embedded-agent-subscribe.handlers.tools.test.ts:2071: channel: "googlechat",
- src/agents/tools/message-tool-discovery.enumeration.test.ts:26: const SESSION_KEY = agent:main:googlechat:group:${FOLDED_SPACE};
- src/agents/tools/message-tool-discovery.enumeration.test.ts:35: context: { channel: "googlechat", to: googlechat:${CANONICAL_SPACE} },

Còn 179 dòng trong evidence JSON.

## imap

Thư mục: `extensions/imap`. Manifest: channels=[], providers=[].

Không phát hiện import tĩnh từ phần giữ lại; điều này không bảo đảm build/runtime an toàn. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

Không phát hiện.

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:143: | Files and knowledge     | document-extract, file-transfer, imap, logbook, memory-wiki, oc-path, web-readability, workboard |
- extensions/ICON_SOURCES.md:84: | imap                   | [Shared OpenClaw mascot](../ui/public/favicon.svg)                                                                                                                                                                   
- scripts/generate-plugin-inventory-doc.mts:40: ["imap", "/automation/imap"],
- scripts/perf/plugin-state-claims-measure.ts:45: plugin: "imap",
- src/cron/isolated-agent/run.delivery-cancellation.test.ts:67: sessionKey: "hook:imap:inbox:1:1",
- src/gateway/server/hooks.early-failure.test.ts:75: sessionKey: "hook:imap:fastmail:11:42",
- src/gateway/server/hooks.early-failure.test.ts:498: const result = await dispatcher.dispatchHookAgentTurn(unsafePluginTurn, "imap");
- src/gateway/server/hooks.early-failure.test.ts:526: rawSourceRef: "imap:IMAP fastmail",
- src/gateway/server/hooks.early-failure.test.ts:551: dispatcher.dispatchHookAgentTurn({ ...pluginHookTurn, deliver: true }, "imap"),
- src/gateway/server/hooks.early-failure.test.ts:570: { name: "session whitespace", override: { sessionKey: "hook:imap:bad value" } },
- src/gateway/server/hooks.early-failure.test.ts:571: { name: "trimmed session whitespace", override: { sessionKey: " hook:imap:message" } },
- src/gateway/server/hooks.early-failure.test.ts:581: dispatcher.dispatchHookAgentTurn({ ...pluginHookTurn, ...override }, "imap"),
- src/gateway/server/hooks.early-failure.test.ts:606: const admission = dispatcher.dispatchHookAgentTurn(pluginHookTurn, "imap");
- src/gateway/server/hooks.early-failure.test.ts:669: const firstPluginRun = dispatcher.dispatchHookAgentTurn(pluginTurn, "imap");
- src/gateway/server/hooks.early-failure.test.ts:670: const duplicatePluginRun = dispatcher.dispatchHookAgentTurn(pluginTurn, "imap");
- src/gateway/server/hooks.early-failure.test.ts:677: await expect(dispatcher.dispatchHookAgentTurn(pluginTurn, "imap")).resolves.toEqual(first);
- src/gateway/server-methods/skills.publisher-identity.test.ts:30: const SLUG = "imap-smtp-email";
- src/plugins/contracts/package-manifest.contract.test.ts:37: pluginId: "imap",
- src/plugins/registry-runtime.channel-ingress.test.ts:792: sessionKey: "hook:imap:account:1",
- test/scripts/imap-packaged-service.test-support.mjs:8: pathToFileURL(path.join(root, "dist/extensions/imap/index.js"))
- test/scripts/imap-packaged-service.test-support.mjs:23: stores.set(options.namespace, createPluginStateSyncKeyedStore("imap", options));
- test/scripts/imap-packaged-service.test-support.mjs:161: assert.equal(registered.id, "imap-watch");
- test/scripts/imap-packaged-service.test-support.mjs:200: (expected === "red" ? [1, 2] : [1, 2, 4, 5]).map((uid) => hook:imap:fixture:7:${uid}),
- test/scripts/imap-packaged-service.test-support.mjs:203: assert(logs.includes("imap: account=fixture uid=3 domain=example.test gate=sender-not-allowed"));
- test/scripts/imap-packaged-service.test-support.mjs:224: console.log("imap-watch restart preserved cursor and dispatched no duplicate mail");
- test/scripts/tsdown-config.test.ts:917: it("routes HTML-only mail and advances the cursor through packaged imap-watch", async () => {
- test/scripts/tsdown-config.test.ts:918: const entryName = "extensions/imap/index";
- test/scripts/tsdown-config.test.ts:920: hasWorkerEntry(config, entryName, "extensions/imap/index.ts"),
- test/scripts/tsdown-config.test.ts:925: const root = fs.realpathSync(createTempDir("openclaw-tsdown-imap-"));
- test/scripts/tsdown-config.test.ts:932: [entryName]: "extensions/imap/index.ts",
- test/scripts/tsdown-config.test.ts:942: [fileURLToPath(new URL("./imap-packaged-service.test-support.mjs", import.meta.url)), root],



## imessage

Thư mục: `extensions/imessage`. Manifest: channels=["imessage"], providers=[].

Không phát hiện import tĩnh từ phần giữ lại; điều này không bảo đảm build/runtime an toàn. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

Không phát hiện.

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:98: | imessage               | [simple-icons@16.31.0](https://www.npmjs.com/package/simple-icons/v/16.31.0) | imessage.svg       |
- extensions/ICON_SOURCES.md:85: | imessage               | [Licensed brand geometry](imessage/assets/activity.svg)                                                                                                                                                              
- extensions/codex/src/app-server/dynamic-tools.source-reply.test.ts:94: const id = "imessage-6264";
- extensions/codex/src/app-server/dynamic-tools.source-reply.test.ts:151: channel: "imessage",
- extensions/codex/src/conversation-turn-input.test.ts:39: const stagedPath = "/tmp/openclaw-proof/.openclaw/media/remote-cache/imessage/photo.jpg";
- extensions/codex/src/conversation-turn-input.test.ts:54: channelId: "imessage",
- extensions/device-pair/index.test.ts:265: ${"sends iMessage a real QR image attachment"} | ${"imessage"} | ${{ senderId: "+15551234567", accountId: "default" }}                                    | ${"+15551234567"}        | ${{ accountId: "default" }}
- extensions/device-pair/index.ts:48: "imessage",
- extensions/memory-lancedb/memory-capture-sanitization.ts:66: /^(?:discord|imessage|line|mattermost|qqbot|signal|slack|telegram|whatsapp)(?:\s|$)/i;
- extensions/policy/src/cli.test.ts:121: route: { channel: "imessage", peer: { kind: "direct", id: "private-peer" } },
- extensions/policy/src/cli.test.ts:226: channels: { imessage: { enabled: false } },
- extensions/policy/src/cli.test.ts:236: route: { channel: "imessage", peer: { kind: "direct", id: peerId } },
- extensions/policy/src/cli.test.ts:528: route: { channel: "imessage", peer: { kind: "group", id: "private-group" } },
- extensions/policy/src/doctor/routing-findings.test.ts:18: route: { channel: "imessage", peer: { kind: "direct", id: secretPeer } },
- extensions/policy/src/doctor/routing-findings.test.ts:26: channels: { imessage: {} },
- extensions/policy/src/doctor/routing-findings.test.ts:39: channels: { imessage: { enabled: false } },
- extensions/policy/src/doctor/routing-findings.test.ts:43: match: { channel: "imessage", peer: { kind: "direct", id: secretPeer } },
- extensions/policy/src/doctor/routing-findings.test.ts:83: bindings: [{ type: "acp", agentId: "main", match: { channel: "imessage" } }],
- extensions/policy/src/doctor/routing-shapes.test.ts:17: channel: "imessage",
- extensions/policy/src/doctor/routing-shapes.test.ts:34: { id: "same", route: { channel: "imessage" }, expect: { agentId: "a" } },
- extensions/policy/src/doctor/routing-shapes.test.ts:35: { id: "same", route: { channel: "imessage" }, expect: { agentId: "b" } },
- extensions/policy/src/doctor/routing-shapes.test.ts:45: route: { channel: "imessage", peer: { kind: "dm", id: "secret" } },
- extensions/policy/src/doctor/routing-shapes.test.ts:57: route: { channel: "imessage" },
- extensions/policy/src/doctor/strictness.test.ts:64: route: { channel: "imessage", peer: { kind: "direct", id: "private" } },
- extensions/policy/src/policy-state-tool-posture.ts:211: imessage: ["cliPath", "dbPath"],
- extensions/policy/src/policy-state.test.ts:238: const cfg = { channels: { imessage: {} }, bindings: [] };
- package.json:353: "!dist/extensions/imessage/**",
- scripts/bench-delivery-recovery.mts:165: imessage: {
- scripts/bench-delivery-recovery.mts:177: imessage: { enabled: true },
- scripts/bench-delivery-recovery.mts:319: announce -> imessage:auto:${jobs.get(job.id)!.to},
- scripts/bench-ingress-polling.mts:164: imessage: {
- scripts/bench-ingress-polling.mts:177: imessage: { enabled: true },
- scripts/bench-session-cost-ready.mts:276: entries.writeSessionEntry(database, agent:main:imessage:direct:${sender}, {
- scripts/bench-session-cost-ready.mts:311: imessage: {
- scripts/bench-session-cost-ready.mts:322: imessage: { enabled: true },

Còn 481 dòng trong evidence JSON.

## irc

Thư mục: `extensions/irc`. Manifest: channels=["irc"], providers=[].

Không phát hiện import tĩnh từ phần giữ lại; điều này không bảo đảm build/runtime an toàn. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

Không phát hiện.

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:142: | Chat and meetings       | buzz, clickclack, feishu, irc, nostr, sms, synology-chat, tlon, zoom-meetings                  |
- extensions/ICON_SOURCES.md:87: | irc                    | [source](https://ircv3.net/apple-touch-icon.png)                                                                                                                                                                     
- extensions/policy/src/doctor/register.ingress-and-secrets.test-utils.ts:276: ["irc", { host: "irc.example.com", nick: "claw" }],
- extensions/policy/src/policy-state-ingress.ts:15: "irc",
- extensions/policy/src/policy-state-ingress.ts:96: irc: [["host", "nick"]],
- package.json:354: "!dist/extensions/irc/**",
- scripts/check-channel-agnostic-boundaries.mts:55: "irc",
- scripts/check-channel-agnostic-boundaries.mts:106: /\b(?:discord|telegram|slack|signal|imessage|whatsapp|google\s*chat|irc|line|zalo|matrix|msteams)\b/i;
- scripts/generate-plugin-inventory-doc.mts:180: ["irc", "IRC"],
- scripts/lib/ci-proof-test-inventory.mts:404: "extensions/irc/runtime-api.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:405: "extensions/irc/src/inbound.behavior.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:406: "extensions/irc/src/monitor.test.ts",
- scripts/lib/config-boundary-guard.mts:378: "irc",
- scripts/lib/extension-test-plan.mts:15: import { isIrcExtensionRoot } from "../../test/vitest/vitest.extension-irc-paths.mjs";
- scripts/lib/extension-test-plan.mts:81: "test/vitest/vitest.extension-irc.config.ts": 1.117,
- scripts/lib/extension-test-plan.mts:127: [isIrcExtensionRoot, "test/vitest/vitest.extension-irc.config.ts"],
- scripts/lib/official-external-channel-catalog.json:10: {"name":"@openclaw/irc","version":"2026.12.10","description":"OpenClaw IRC channel plugin","source":"official","kind":"channel","openclaw":{"channel":{"id":"irc","configuredState":{"env":{"allOf":["IRC_HOST","IRC_NICK"]}},"label":"IRC","sel
- scripts/perf/pairing-extra-transports.mts:13: } from "../../extensions/irc/src/irc-server.test-support.js";
- scripts/perf/pairing-extra-transports.mts:33: "irc",
- scripts/perf/pairing-extra-transports.mts:150: "irc",
- scripts/perf/pairing-extra-transports.mts:153: irc: {
- scripts/perf/pairing-extra-transports.mts:482: case "irc":
- scripts/qa/maturity-inventory.mts:16: "irc",
- scripts/qa/render-maturity-docs.ts:210: "community-channels": ["mattermost-line-irc-nextcloud-talk-nostr-twitch-tlon-synology-chat"],
- scripts/test-projects.test-support.mts:303: const EXTENSION_IRC_VITEST_CONFIG = "test/vitest/vitest.extension-irc.config.ts";
- scripts/write-cli-startup-metadata.ts:35: "irc",
- src/auto-reply/dispatch.delivery-order.test.ts:415: SessionKey: "agent:main:irc:direct:owner",
- src/auto-reply/dispatch.delivery-order.test.ts:416: Provider: "irc",
- src/auto-reply/dispatch.delivery-order.test.ts:417: Surface: "irc",
- src/auto-reply/dispatch.delivery-order.test.ts:418: OriginatingChannel: "irc",
- src/auto-reply/dispatch.delivery-order.test.ts:419: OriginatingTo: "irc:owner",
- src/auto-reply/reply/agent-runner-execution-session-events.test.ts:259: const policySessionKey = "agent:main:irc:default:direct:alice";
- src/auto-reply/reply/agent-runner-execution-session-events.test.ts:275: redeemed = [policySessionKey, "agent:main:irc:default:direct:bob", "main"].map((sessionKey) =>
- src/auto-reply/reply/commands-subagents/action-agents.test.ts:148: const text = await agentsReply("irc", [subagentRun("irc worker")]);
- src/auto-reply/reply/commands-subagents/action-agents.test.ts:150: expect(text).toContain("irc worker (bindings unavailable)");

Còn 122 dòng trong evidence JSON.

## line

Thư mục: `extensions/line`. Manifest: channels=["line"], providers=[].

Không phát hiện import tĩnh từ phần giữ lại; điều này không bảo đảm build/runtime an toàn. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

Không phát hiện.

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:99: | line                   | [simple-icons@16.31.0](https://www.npmjs.com/package/simple-icons/v/16.31.0) | line.svg           |
- extensions/ICON_SOURCES.md:93: | line                   | [Licensed brand geometry](line/assets/activity.svg)                                                                                                                                                                  
- extensions/ICON_SOURCES.md:136: | parallel               | [First-party favicon](https://platform.parallel.ai/favicon-platform.svg)                                                                                                                                             
- extensions/acpx/src/codex-auth-bridge.migration.test.ts:10: import { splitCommandParts } from "./command-line.js";
- extensions/acpx/src/codex-auth-bridge.test.ts:12: import { splitCommandParts, type AcpxAgentCommand } from "./command-line.js";
- extensions/acpx/src/codex-auth-bridge.test.ts:532: name: "persisted UTF-16 line tail",
- extensions/acpx/src/codex-auth-bridge.ts:21: import { splitCommandParts, type AcpxAgentCommand } from "./command-line.js";
- extensions/acpx/src/codex-trust-config.ts:162: .filter((line, index, lines) => !(line === "" && lines[index - 1] === ""))
- extensions/acpx/src/config-schema.ts:2: import type { AcpxAgentCommand } from "./command-line.js";
- extensions/acpx/src/config.ts:14: import { splitCommandParts } from "./command-line.js";
- extensions/acpx/src/harness.ts:7: import { renderAgentCommand } from "./command-line.js";
- extensions/acpx/src/native-agents.ts:2: import { renderAgentCommand } from "./command-line.js";
- extensions/acpx/src/native-cli-sign-in.ts:95: return lines.findLast((line) => line.trim() && !line.includes("://"))?.trim();
- extensions/acpx/src/pi-session-store.ts:198: return content.split(/\r?\n/u).flatMap((line) => {
- extensions/acpx/src/pi-session-store.ts:199: if (!line.trim()) {
- extensions/acpx/src/pi-session-store.ts:202: const value = safeParseJson<unknown>(line);
- extensions/acpx/src/pi-session-store.ts:231: function processSummaryLine(state: PiSummaryScanState, line: Buffer): void {
- extensions/acpx/src/pi-session-store.ts:232: const content = line.at(-1) === 0x0d ? line.subarray(0, -1) : line;
- extensions/acpx/src/pi-session-upstream-activity.ts:63: classifyLine(line) {
- extensions/acpx/src/pi-session-upstream-activity.ts:64: const entry = safeParseJson<unknown>(line);
- extensions/acpx/src/process-lease.ts:7: import { renderAgentCommand, splitCommandParts, type AcpxAgentCommand } from "./command-line.js";
- extensions/acpx/src/process-reaper.ts:7: import type { AcpxAgentCommand } from "./command-line.js";
- extensions/acpx/src/process-reaper.ts:183: for (const line of stdout.split(/\r?\n/)) {
- extensions/acpx/src/process-reaper.ts:184: const match = /^\s*(?<pid>\d+)\s+(?<ppid>\d+)\s+(?<command>.+?)\s*$/.exec(line);
- extensions/acpx/src/runtime-argv.process.test.ts:16: import { splitCommandParts } from "./command-line.js";
- extensions/acpx/src/runtime-probe.test.ts:4: import { renderAgentCommand, type AcpxAgentCommand } from "./command-line.js";
- extensions/acpx/src/runtime-process-cleanup.ts:1: import { renderAgentCommand, type AcpxAgentCommand } from "./command-line.js";
- extensions/acpx/src/runtime-session-store.ts:11: import { renderAgentCommand, splitCommandParts, type AcpxAgentCommand } from "./command-line.js";
- extensions/acpx/src/runtime.test-support.ts:10: import { splitCommandParts, type AcpxAgentCommand } from "./command-line.js";
- extensions/acpx/src/runtime.test.ts:13: import { renderAgentCommand, type AcpxAgentCommand } from "./command-line.js";
- extensions/acpx/src/runtime.ts:39: } from "./command-line.js";
- extensions/acpx/src/service-cwd.process.test.ts:72: .map((line) => JSON.parse(line));
- extensions/acpx/src/service-env.process.test.ts:76: .map((line) => JSON.parse(line));
- extensions/acpx/test/codex-app-server.test.ts:6: "settles an interrupted fixture turn before dispatching the next input line (empty answer first: %s)",
- extensions/acpx/test/codex-app-server.test.ts:31: .map((line) => JSON.parse(line) as Record<string, unknown>);

Còn 13308 dòng trong evidence JSON.

## matrix

Thư mục: `extensions/matrix`. Manifest: channels=["matrix"], providers=[].

Build có nguy cơ lỗi do import tới file bị xóa; runtime lỗi nếu đường dẫn đó được thực thi. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ hoặc chuyển các import dưới đây và cập nhật test tương ứng; gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

- `extensions/qa-lab/src/live-transports/matrix/substrate/e2ee-client.ts:10` → `extensions/matrix/test-api.ts`
- `extensions/qa-lab/src/live-transports/matrix/substrate/e2ee-client.ts:10` → `extensions/matrix/test-api.ts` (type-only)
- `extensions/qa-lab/src/live-transports/matrix/scenarios/scenario-runtime-e2ee-cli-shared.ts:4` → `extensions/matrix/test-api.ts` (type-only)
- `extensions/qa-lab/src/live-transports/matrix/scenarios/scenario-runtime-e2ee-shared.ts:3` → `extensions/matrix/test-api.ts` (type-only)
- `extensions/qa-lab/src/live-transports/matrix/scenarios/scenario-runtime-e2ee.test-helpers.ts:1` → `extensions/matrix/test-api.ts` (type-only)
- `extensions/qa-lab/src/live-transports/matrix/scenarios/scenario-runtime-e2ee-device-verification.test.ts:1` → `extensions/matrix/test-api.ts` (type-only)
- `extensions/qa-lab/src/live-transports/matrix/scenarios/scenario-runtime-e2ee-shared.test.ts:2` → `extensions/matrix/test-api.ts` (type-only)

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:100: | matrix                 | [simple-icons@16.31.0](https://www.npmjs.com/package/simple-icons/v/16.31.0) | matrix.svg         |
- extensions/ICON_SOURCES.md:103: | matrix                 | [source](https://matrix.org/assets/favicon.svg)                                                                                                                                                                      
- extensions/beam/scripts/package-cleaners.test.ts:9: it("stages the pinned offline platform matrix and refuses a corrupt or missing cache", () => {
- extensions/codex/src/app-server/auth-requirement-matrix.test.ts:9: const AGENT_DIR = "/tmp/openclaw-codex-auth-matrix";
- extensions/codex/src/app-server/auth-requirement-matrix.test.ts:22: access: "matrix-access-token",
- extensions/codex/src/app-server/auth-requirement-matrix.test.ts:23: refresh: "matrix-refresh-token",
- extensions/codex/src/app-server/auth-requirement-matrix.test.ts:25: accountId: "matrix-account",
- extensions/codex/src/app-server/auth-requirement-matrix.test.ts:30: key: kind === "unusable" ? "" : "matrix-api-key",
- extensions/codex/src/app-server/sandbox-exec-server-node-relay.test.ts:330: ["encoded matrix", urlParams("https://x/p%3Bjsessionid%3Dsynthetic-canary")],
- extensions/codex/src/app-server/sandbox-exec-server-node-relay.test.ts:331: ["nested matrix", urlParams("https://x/a;region=west/b;session_id=synthetic-canary")],
- extensions/diagnostics-otel/src/service.test.ts:2801: channel: "matrix",
- extensions/diagnostics-otel/src/service.test.ts:2806: channel: "matrix",
- extensions/diagnostics-otel/src/service.test.ts:2821: "openclaw.channel": "matrix",
- extensions/diagnostics-otel/src/service.test.ts:2835: "openclaw.channel": "matrix",
- extensions/diagnostics-prometheus/src/service.test.ts:476: channel: "matrix",
- extensions/diagnostics-prometheus/src/service.test.ts:497: openclaw_message_delivery_started_total{channel="matrix",delivery_kind="text"} 1
- extensions/policy/src/doctor/register.models-and-mcp.test-utils.ts:1035: matrix: {
- extensions/policy/src/doctor/register.models-and-mcp.test-utils.ts:1065: source: "oc://openclaw.config/channels/matrix/rooms/standup/requireMention",
- extensions/policy/src/policy-state-ingress.ts:18: "matrix",
- extensions/policy/src/policy-state-ingress.ts:98: matrix: [
- extensions/qa-lab/package.json:26: "@openclaw/matrix": "workspace:*",
- extensions/qa-lab/shared/evidence-gallery-types.ts:58: kind: "ux-matrix";
- extensions/qa-lab/shared/evidence-gallery-types.ts:66: matrix: {
- extensions/qa-lab/src/bus-state.test.ts:42: const providerMessageId = "$provider-event:matrix.test";
- extensions/qa-lab/src/channel-driver-lifecycle.test.ts:29: { channelId: "matrix", driver: "live", outputDir: "/tmp/matrix-lifecycle" },
- extensions/qa-lab/src/channel-driver-lifecycle.test.ts:63: { channelId: "matrix", driver: "live", outputDir: "/tmp/matrix-lifecycle" },
- extensions/qa-lab/src/channel-driver-lifecycle.test.ts:84: { channelId: "matrix", driver: "live", outputDir: "/tmp/matrix-lifecycle" },
- extensions/qa-lab/src/ci-smoke-plan.test.ts:64: expect(parts.slice(0, -1).some((part) => part.runs.some((run) => run.slug === "matrix"))).toBe(
- extensions/qa-lab/src/ci-smoke-plan.test.ts:67: expect(parts.at(-1)?.runs.some((run) => run.slug === "matrix")).toBe(true);
- extensions/qa-lab/src/ci-smoke-plan.test.ts:78: eligibleChannels: ["telegram", "matrix"],
- extensions/qa-lab/src/ci-smoke-plan.test.ts:118: (parts[index]?.runs.some((run) => run.slug === "matrix") ? 3 : 0),
- extensions/qa-lab/src/ci-smoke-plan.test.ts:133: eligibleChannels: ["telegram", "matrix"],
- extensions/qa-lab/src/ci-smoke-plan.ts:8: const QA_SMOKE_CI_CHANNELS = ["telegram", "matrix"] as const;
- extensions/qa-lab/src/ci-smoke-plan.ts:107: (scenario) => selectQaSmokeCiEligibilityChannel(scenario) === "matrix",
- extensions/qa-lab/src/ci-smoke-plan.ts:110: .filter((scenario) => selectQaSmokeCiEligibilityChannel(scenario) !== "matrix")

Còn 3550 dòng trong evidence JSON.

## mattermost

Thư mục: `extensions/mattermost`. Manifest: channels=["mattermost"], providers=[].

Các import trong test sẽ hỏng khi chạy hoặc typecheck test. Chưa thấy import trực tiếp ngoài test. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ hoặc chuyển các import dưới đây và cập nhật test tương ứng; gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

- `extensions/qa-lab/src/crabline-transport-thread-routing.test.ts:1` → `extensions/mattermost/channel-plugin-api.ts`
- `extensions/qa-lab/src/crabline-transport-thread-routing.test.ts:2` → `extensions/mattermost/runtime-api.ts`

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:101: | mattermost             | [simple-icons@16.31.0](https://www.npmjs.com/package/simple-icons/v/16.31.0) | mattermost.svg     |
- extensions/ICON_SOURCES.md:104: | mattermost             | [Licensed brand geometry](mattermost/assets/activity.svg)                                                                                                                                                            
- extensions/memory-lancedb/memory-capture-sanitization.ts:66: /^(?:discord|imessage|line|mattermost|qqbot|signal|slack|telegram|whatsapp)(?:\s|$)/i;
- extensions/policy/src/doctor/register.ingress-and-secrets.test-utils.ts:278: ["mattermost", { baseUrl: "https://mattermost.example.com", botToken: "mm-token" }],
- extensions/policy/src/policy-state-ingress.ts:17: "mattermost",
- extensions/policy/src/policy-state-ingress.ts:102: mattermost: [["baseUrl", "botToken"]],
- extensions/qa-lab/package.json:27: "@openclaw/mattermost": "workspace:*",
- extensions/qa-lab/src/crabline-transport-thread-routing.test.ts:1: import { mattermostPlugin } from "@openclaw/mattermost/channel-plugin-api.js";
- extensions/qa-lab/src/crabline-transport-thread-routing.test.ts:2: import { setMattermostRuntime } from "@openclaw/mattermost/runtime-api.js";
- extensions/qa-lab/src/crabline-transport-thread-routing.test.ts:83: await withTransport("mattermost", async (transport) => {
- extensions/qa-lab/src/crabline-transport-thread-routing.test.ts:100: "qa-lab-crabline-mattermost-thread-correlation-test",
- extensions/qa-lab/src/crabline-transport-thread-routing.test.ts:104: const root = await send("mattermost seed root");
- extensions/qa-lab/src/crabline-transport-thread-routing.test.ts:107: await send("mattermost unrelated root");
- extensions/qa-lab/src/crabline-transport-thread-routing.test.ts:109: waitForReply(transport, conversation, root.id, "mattermost unrelated root", 50),
- extensions/qa-lab/src/crabline-transport-thread-routing.test.ts:111: await send("mattermost threaded reply", root.id);
- extensions/qa-lab/src/crabline-transport-thread-routing.test.ts:113: waitForReply(transport, conversation, root.id, "mattermost threaded reply"),
- extensions/qa-lab/src/crabline-transport-thread-routing.test.ts:114: ).resolves.toMatchObject({ threadId: root.id, text: "mattermost threaded reply" });
- extensions/qa-lab/src/crabline-transport-thread-routing.test.ts:119: await withTransport("mattermost", async (transport) => {
- extensions/qa-lab/src/crabline-transport-thread-routing.test.ts:123: runId: "run-mattermost-symbolic-thread",
- extensions/qa-lab/src/crabline-transport-thread-routing.test.ts:129: text: "mattermost symbolic thread seed",
- extensions/qa-lab/src/crabline-transport-thread-routing.test.ts:133: sessionKey: "agent:qa:mattermost-symbolic-thread",
- extensions/qa-lab/src/crabline-transport-thread-routing.test.ts:134: message: "mattermost symbolic threaded reply",
- extensions/qa-lab/src/crabline-transport-thread-routing.test.ts:140: channel: "mattermost",
- extensions/qa-lab/src/crabline-transport-thread-routing.test.ts:149: text: "mattermost symbolic threaded reply",
- extensions/qa-lab/src/crabline-transport-thread-routing.test.ts:157: "mattermost symbolic threaded reply",
- extensions/qa-lab/src/crabline-transport-thread-routing.test.ts:159: ).resolves.toMatchObject({ threadId, text: "mattermost symbolic threaded reply" });
- extensions/qa-lab/src/crabline-transport.test.ts:267: await withTransport("mattermost", async (transport) => {
- extensions/qa-lab/src/crabline-transport.test.ts:268: expect(transport.requiredPluginIds).toEqual(["mattermost"]);
- extensions/qa-lab/src/crabline-transport.test.ts:271: }) as { channels?: { mattermost?: Record<string, unknown> } };
- extensions/qa-lab/src/crabline-transport.test.ts:274: mattermost: {
- extensions/qa-lab/src/crabline-transport.test.ts:276: botToken: "crabline-mattermost-token",
- extensions/qa-lab/src/crabline-transport.test.ts:283: MATTERMOST_BOT_TOKEN: "crabline-mattermost-token",
- extensions/qa-lab/src/crabline-transport.test.ts:288: "mattermost",
- extensions/qa-lab/src/crabline-transport.test.ts:295: channel: "mattermost",
- extensions/qa-lab/src/crabline-transport.test.ts:298: expect(mattermostGatewayConfig.channels?.mattermost?.streaming).toEqual({ mode: "off" });

Còn 286 dòng trong evidence JSON.

## msteams

Thư mục: `extensions/msteams`. Manifest: channels=["msteams"], providers=[].

Không phát hiện import tĩnh từ phần giữ lại; điều này không bảo đảm build/runtime an toàn. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

Không phát hiện.

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:102: | msteams                | [simple-icons@11.15.0](https://www.npmjs.com/package/simple-icons/v/11.15.0) | microsoftteams.svg |
- extensions/ICON_SOURCES.md:118: | msteams                | [source](https://apps.apple.com/us/app/id1113153706) · [asset](https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/fa/7b/87/fa7b87d4-cd47-baa8-62e0-6c9043d87592/AppIcon-0-0-1x_U007epad-0-1-0-0-85-220.png/512x512
- extensions/policy/src/doctor/register.models-and-mcp.test-utils.ts:1026: msteams: {
- extensions/policy/src/doctor/register.models-and-mcp.test-utils.ts:1061: "oc://openclaw.config/channels/msteams/teams/engineering/channels/general/requireMention",
- extensions/policy/src/policy-state-ingress.ts:19: "msteams",
- extensions/qa-lab/src/gateway-log-sentinel.test.ts:48: [null, "msteams block reply failed: Error: throttled"],
- extensions/qa-lab/src/live-transports/shared/scenario-selection.test.ts:176: { channelId: "msteams", scenarioIds: ["channel-canary"] },
- extensions/qa-lab/src/live-transports/shared/scenario-selection.test.ts:197: "selected QA scenario(s) do not match the current QA lane: channel-canary (channel=qa-channel|telegram|buzz|msteams)",
- extensions/qa-lab/src/profile-evidence-sharding.test.ts:27: ["msteams", true, false],
- extensions/qa-lab/src/providers/mock-openai/mock-openai-contracts.ts:243: export const QA_MSTEAMS_THREAD_DEDUPE_PROMPT_RE = /qa msteams thread message-tool final dedupe/i;
- extensions/qa-lab/src/providers/mock-openai/server.test.ts:456: "qa msteams thread message-tool final dedupe. msteams message target: conversation:19:other@thread.tacv2;messageid=other-root. exact marker: QA-MSTEAMS-THREAD-DEDUPE-OK",
- extensions/qa-lab/src/providers/mock-openai/server.ts:1276: const target = /msteams message target:\s*([^]+)/iu.exec(prompt)?.[1]?.trim();
- extensions/teams-meetings/index.test.ts:30: transcriptSource: { id: "teams", aliases: ["teams-meetings", "microsoft-teams", "msteams"] },
- extensions/teams-meetings/index.ts:35: aliases: ["teams-meetings", "microsoft-teams", "msteams"],
- package.json:367: "!dist/extensions/msteams/**",
- package.json:2403: "test:windows:ci:2": "node scripts/test-projects.mts src/agents/github-exec-launch.test.ts src/shared/pid-alive.env.test.ts src/agents/cli-executable-identity.test.ts src/plugin-sdk/windows-spawn.test.ts src/infra/fs-safe-pinned-write-errno
- scripts/check-channel-agnostic-boundaries.mts:59: "msteams",
- scripts/check-channel-agnostic-boundaries.mts:106: /\b(?:discord|telegram|slack|signal|imessage|whatsapp|google\s*chat|irc|line|zalo|matrix|msteams)\b/i;
- scripts/check-database-first-legacy-stores.mts:233: /\b(?:process-leases|session-toggles|known-users|msteams-conversations|msteams-polls|msteams-sso-tokens|bot-storage|sync-store|thread-bindings|inbound-dedupe|startup-verification|storage-meta|crypto-idb-snapshot|command-deploy-cache|plugin-
- scripts/check-no-raw-channel-fetch.mts:37: bundledPluginCallsite("msteams", "src/graph.ts", 47),
- scripts/check-no-raw-channel-fetch.mts:38: bundledPluginCallsite("msteams", "src/sdk.ts", 400),
- scripts/check-no-raw-channel-fetch.mts:39: bundledPluginCallsite("msteams", "src/sdk.ts", 441),
- scripts/ci-changed-scope.mjs:157: /^(?:src\/agents\/tools\/(?:media-tool-file-url\.windows\.test|media-tool-shared(?:\.test)?|pdf-tool(?:\.test)?)|src\/auto-reply\/(?:reply\/stage-sandbox-media|reply\.triggers\.trigger-handling\.stages-inbound-media-into-sandbox-workspace\.
- scripts/e2e/docker-selected-plugins.sh:16: SELECTED_PLUGINS="${OPENCLAW_DOCKER_SELECTED_PLUGINS:-slack,msteams clickclack,slack,whatsapp}"
- scripts/e2e/lib/docker-selected-plugins/assertions.mjs:32: msteams: {
- scripts/e2e/lib/docker-selected-plugins/assertions.mjs:99: msteams: ["@microsoft/teams.apps"],
- scripts/e2e/lib/docker-selected-plugins/scenario.sh:14: ["clickclack", "slack", "msteams", "whatsapp"].map((id) => [id, { enabled: true }]),
- scripts/e2e/lib/docker-selected-plugins/scenario.sh:23: for plugin_id in clickclack slack msteams whatsapp clawrouter; do
- scripts/e2e/lib/upgrade-survivor/diagnostics.mjs:1986: !["@openclaw/discord", "@openclaw/msteams"].includes(companion.package) ||
- scripts/full-release-candidate-contract.mjs:274: const activeScenarios = scenarios.filter((scenario) => scenario !== "msteams-polls");
- scripts/generate-plugin-inventory-doc.mts:65: "msteams",
- scripts/generate-plugin-inventory-doc.mts:191: ["msteams", "Microsoft Teams"],
- scripts/lib/ci-proof-test-inventory.mts:487: "extensions/msteams/doctor-contract-api.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:488: "extensions/msteams/src/conversation-store-state.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:489: "extensions/msteams/src/conversation-store.shared.test.ts",

Còn 357 dòng trong evidence JSON.

## nextcloud-talk

Thư mục: `extensions/nextcloud-talk`. Manifest: channels=["nextcloud-talk"], providers=[].

Không phát hiện import tĩnh từ phần giữ lại; điều này không bảo đảm build/runtime an toàn. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

Không phát hiện.

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:103: | nextcloud-talk         | [simple-icons@16.31.0](https://www.npmjs.com/package/simple-icons/v/16.31.0) | nextcloud.svg      |
- extensions/ICON_SOURCES.md:122: | nextcloud-talk         | [First-party source](https://raw.githubusercontent.com/nextcloud/spreed/main/img/app.svg)                                                                                                                            
- extensions/policy/src/doctor/register.ingress-and-secrets.test-utils.ts:279: ["nextcloud-talk", { baseUrl: "https://nextcloud.example.com", botSecret: "nc-secret" }],
- extensions/policy/src/policy-state-ingress.ts:20: "nextcloud-talk",
- extensions/policy/src/policy-state-ingress.ts:103: "nextcloud-talk": [
- package.json:371: "!dist/extensions/nextcloud-talk/**",
- scripts/check-channel-agnostic-boundaries.mts:60: "nextcloud-talk",
- scripts/lib/ci-policy-test-watch.mts:729: watchGlobs: ["extensions/nextcloud-talk/assets/icon.png"],
- scripts/lib/ci-proof-test-inventory.mts:501: "extensions/nextcloud-talk/src/channel.lifecycle.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:502: "extensions/nextcloud-talk/src/inbound.authz.test.ts",
- scripts/lib/config-boundary-guard.mts:382: "nextcloud-talk",
- scripts/lib/official-external-channel-catalog.json:15: {"name":"@openclaw/nextcloud-talk","version":"2026.12.10","description":"OpenClaw Nextcloud Talk channel plugin for conversations.","source":"official","kind":"channel","openclaw":{"channel":{"id":"nextcloud-talk","configuredState":{"env":{
- scripts/perf/model-fallback-activation-inputs.ts:48: const channels = ["clickclack", "discord", "nextcloud-talk", "reef", "slack", "x"];
- scripts/perf/pairing-extra-transports.mts:17: } from "../../extensions/nextcloud-talk/src/signature.js";
- scripts/perf/pairing-extra-transports.mts:35: "nextcloud-talk",
- scripts/perf/pairing-extra-transports.mts:259: const random = req.headers["x-nextcloud-talk-bot-random"];
- scripts/perf/pairing-extra-transports.mts:260: const signature = req.headers["x-nextcloud-talk-bot-signature"];
- scripts/perf/pairing-extra-transports.mts:283: const webhookPath = "/pairing-attribution/nextcloud-talk";
- scripts/perf/pairing-extra-transports.mts:285: "nextcloud-talk",
- scripts/perf/pairing-extra-transports.mts:288: "nextcloud-talk": {
- scripts/perf/pairing-extra-transports.mts:318: "x-nextcloud-talk-random": signed.random,
- scripts/perf/pairing-extra-transports.mts:319: "x-nextcloud-talk-signature": signed.signature,
- scripts/perf/pairing-extra-transports.mts:320: "x-nextcloud-talk-backend": baseUrl,
- scripts/perf/pairing-extra-transports.mts:486: case "nextcloud-talk":
- scripts/perf/plugin-auto-enable-materialize.ts:34: const channels = ["clickclack", "discord", "nextcloud-talk", "reef", "slack", "x"];
- scripts/qa/maturity-inventory.mts:19: "nextcloud-talk",
- scripts/qa/render-maturity-docs.ts:210: "community-channels": ["mattermost-line-irc-nextcloud-talk-nostr-twitch-tlon-synology-chat"],
- src/channels/bundled-channel-ids.generated.ts:75: channelId: "nextcloud-talk",
- src/channels/bundled-channel-registration.generated.ts:71: channelId: "nextcloud-talk",
- src/channels/plugins/configured-state.test.ts:42: { channelId: "nextcloud-talk", env: { NEXTCLOUD_TALK_BOT_SECRET: "secret" } },
- src/channels/plugins/configured-state.test.ts:68: channelId: "nextcloud-talk",
- src/channels/plugins/configured-state.test.ts:69: cfg: { channels: { "nextcloud-talk": { baseUrl: "https://cloud.example.test" } } },
- src/channels/plugins/contracts/channel-import-guardrails.test.ts:36: nextcloud-talk signal slack synology-chat telegram tlon twitch whatsapp zalo zalouser.split(
- src/channels/plugins/contracts/channel-import-guardrails.test.ts:107: imessage irc llm-task line lobster matrix mattermost memory-lancedb msteams nextcloud-talk
- src/channels/plugins/contracts/plugin-shape.contract.test.ts:13: "nextcloud-talk",

Còn 86 dòng trong evidence JSON.

## nostr

Thư mục: `extensions/nostr`. Manifest: channels=["nostr"], providers=[].

Không phát hiện import tĩnh từ phần giữ lại; điều này không bảo đảm build/runtime an toàn. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

Không phát hiện.

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:142: | Chat and meetings       | buzz, clickclack, feishu, irc, nostr, sms, synology-chat, tlon, zoom-meetings                  |
- extensions/ICON_SOURCES.md:123: | nostr                  | [source](https://raw.githubusercontent.com/mbarulli/nostr-logo/main/PNG/nostr-icon-white-on-purple-512x512.png)                                                                                                      
- package.json:372: "!dist/extensions/nostr/**",
- package.json:2594: "nostr-tools": "2.26.1",
- scripts/bench-plugin-views.md:21: workboard,memory-core,nostr,x,clawrouter,whatsapp,knowledge,mcp-relay. Its default
- scripts/bench-plugin-views.ts:51: plugins: { type: "string", default: "workboard,memory-core,nostr" },
- scripts/bench-plugin-views.ts:100: (id) => !["workboard", "memory-core", "nostr", ...remainingPluginIds].includes(id),
- scripts/bench-plugin-views.ts:473: channelOrder: ["nostr"],
- scripts/bench-plugin-views.ts:474: channelLabels: { nostr: "Nostr" },
- scripts/bench-plugin-views.ts:476: nostr: {
- scripts/bench-plugin-views.ts:483: channelAccounts: { nostr: [{ accountId: "benchmark", configured: true, running: true }] },
- scripts/bench-plugin-views.ts:484: channelDefaultAccountId: { nostr: "benchmark" },
- scripts/bench-plugin-views.ts:1375: await page.locator("#nostr-profile-name").fill("Benchmark Updated");
- scripts/bench-plugin-views.ts:1376: await expect(page.locator("#nostr-profile-name")).toHaveValue("Benchmark Updated");
- scripts/bench-plugin-views.ts:1717: nostr: "settings/profile; no feed renderer exists",
- scripts/check-changed.mts:147: /^(?:package\.json$|ui\/src\/|extensions\/(?:(?:workboard|memory-core|nostr|whatsapp)\/browser\/|(?:clawrouter|x)\/src\/control-ui\.tsx$)|config\/(?:control|plugin)-ui-\w+-baseline\.txt$|scripts\/(?:check-control-ui-controllers|control-ui-s
- scripts/check-channel-agnostic-boundaries.mts:61: "nostr",
- scripts/control-ui-mock-channels.ts:10: { id: "nostr", label: "Nostr", detailLabel: "Nostr relays" },
- scripts/control-ui-mock-plugins.ts:295: "nostr",
- scripts/control-ui-mock-plugins.ts:377: ["nostr", { source: { kind: "bundled" }, declared: { channels: ["nostr"] } }],
- scripts/control-ui-solid-inventory.mts:12: "extensions/nostr/browser",
- scripts/lib/ci-proof-test-inventory.mts:503: "extensions/nostr/doctor-contract-api.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:504: "extensions/nostr/src/channel.outbound.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:505: "extensions/nostr/src/nostr-state-store.test.ts",
- scripts/lib/ci-test-tier-policy.mts:275: "extensions/nostr/src/nostr-bus.inbound.test.ts",
- scripts/lib/control-ui-first-run-plugins.ts:84: ["nostr", "Nostr"],
- scripts/lib/control-ui-first-run-plugins.ts:96: if (pluginId === "nostr") {
- scripts/lib/control-ui-first-run-plugins.ts:103: pluginId === "nostr"
- scripts/lib/official-external-channel-catalog.json:16: {"name":"@openclaw/nostr","version":"2026.12.10","description":"OpenClaw Nostr channel plugin for NIP-04 encrypted direct messages.","source":"official","kind":"channel","openclaw":{"channel":{"id":"nostr","configuredState":{"env":{"anyOf":
- scripts/lib/optional-bundled-clusters.mjs:8: "nostr",
- scripts/perf/pairing-extra-transports.mts:8: import { encrypt } from "nostr-tools/nip04";
- scripts/perf/pairing-extra-transports.mts:9: import { finalizeEvent, generateSecretKey, getPublicKey } from "nostr-tools/pure";
- scripts/perf/pairing-extra-transports.mts:18: import { createNostrRelayFixture } from "../../extensions/nostr/src/nostr-relay.test-harness.js";
- scripts/perf/pairing-extra-transports.mts:34: "nostr",
- scripts/perf/pairing-extra-transports.mts:185: "nostr",

Còn 119 dòng trong evidence JSON.

## qa-channel

Thư mục: `extensions/qa-channel`. Manifest: channels=["qa-channel"], providers=[].

Các import trong test sẽ hỏng khi chạy hoặc typecheck test. Chưa thấy import trực tiếp ngoài test. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ hoặc chuyển các import dưới đây và cập nhật test tương ứng; gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

- `extensions/qa-lab/src/harness-runtime.integration.test.ts:1` → `extensions/qa-channel/api.ts`
- `extensions/qa-lab/src/scenario-catalog.approval.test.ts:1` → `extensions/qa-channel/api.ts`
- `extensions/qa-lab/src/scenario-catalog.delegation.test.ts:4` → `extensions/qa-channel/api.ts`
- `extensions/qa-lab/src/scenario-channel.test-support.ts:8` → `extensions/qa-channel/api.ts`
- `extensions/qa-lab/src/scenario-memory-completed-reply.test.ts:6` → `extensions/qa-channel/api.ts`
- `extensions/qa-lab/src/scenario-retained-final.test.ts:10` → `extensions/qa-channel/api.ts`
- `extensions/qa-lab/src/self-check.test.ts:6` → `extensions/qa-channel/api.ts`

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:147: | Utilities and reports   | autoreview, parallel, qa-channel, qa-lab, team-reports, tokenjuice                                   |
- extensions/ICON_SOURCES.md:140: | qa-channel             | [Shared OpenClaw mascot](../ui/public/favicon.svg)                                                                                                                                                                   
- extensions/memory-core/src/session-search-visibility.test.ts:140: "agent:main:qa-channel:direct:dm:friend": directEntry("other-private", 1),
- extensions/memory-core/src/session-search-visibility.test.ts:171: "agent:main:qa-channel:direct:dm:friend": directEntry("other-private", 1),
- extensions/memory-core/src/standing-intents.test.ts:61: provider: "qa-channel",
- extensions/memory-core/src/standing-intents.test.ts:271: const source = { provider: "qa-channel", channel: "qa-dm-5", senderId: "owner-1" };
- extensions/memory-core/src/standing-intents.test.ts:310: provider: "qa-channel",
- extensions/memory-core/src/standing-intents.test.ts:338: provider: "qa-channel",
- extensions/policy/src/policy-state-ingress.ts:24: const OPEN_GROUPS_DEFAULT_TO_NO_MENTION_CHANNELS = new Set(["feishu", "qa-channel"]);
- extensions/policy/src/policy-state-tool-posture.ts:212: "qa-channel": ["baseUrl"],
- extensions/qa-lab/api.ts:16: export { createQaChannelTransport } from "./src/qa-channel-transport.js";
- extensions/qa-lab/index.test.ts:7: vi.mock("openclaw/plugin-sdk/qa-channel", () => {
- extensions/qa-lab/index.test.ts:12: vi.mock("openclaw/plugin-sdk/qa-channel-protocol", () => {
- extensions/qa-lab/runtime-api.ts:23: } from "openclaw/plugin-sdk/qa-channel";
- extensions/qa-lab/runtime-api.ts:43: } from "openclaw/plugin-sdk/qa-channel-protocol";
- extensions/qa-lab/src/bundled-plugin-staging.test.ts:50: const selected = ["qa-channel", "memory-core", "runtime-only", "source-only"];
- extensions/qa-lab/src/bundled-plugin-staging.test.ts:59: "dist/extensions/qa-channel/index.js": ${sdkImport}\nimport "../../shared-chunk.js";\nexport const accountId = normalizeAccountId("QA");,
- extensions/qa-lab/src/bundled-plugin-staging.test.ts:60: "extensions/qa-channel/openclaw.plugin.json": {
- extensions/qa-lab/src/bundled-plugin-staging.test.ts:61: id: "qa-channel",
- extensions/qa-lab/src/bundled-plugin-staging.test.ts:76: for (const id of ["qa-channel", "memory-core", "image-generation-core", "unused-plugin"]) {
- extensions/qa-lab/src/bundled-plugin-staging.test.ts:91: await expect(readFile(plugin("qa-channel/openclaw.plugin.json"), "utf8")).resolves.toContain(
- extensions/qa-lab/src/bundled-plugin-staging.test.ts:95: ["qa-channel/index.js", "accountId", "qa"],
- extensions/qa-lab/src/bundled-plugin-staging.test.ts:158: ["qa-channel", "2026.4.8"],
- extensions/qa-lab/src/bundled-plugin-staging.test.ts:165: expect((await f.stage(["memory-core", "qa-channel"])).runtimeHostVersion).toBe(expected);
- extensions/qa-lab/src/bus-queries.ts:11: } from "openclaw/plugin-sdk/qa-channel-protocol";
- extensions/qa-lab/src/bus-server.test.ts:3: import type { QaBusPollResult } from "openclaw/plugin-sdk/qa-channel-protocol";
- extensions/qa-lab/src/bus-server.ts:8: } from "openclaw/plugin-sdk/qa-channel-protocol";
- extensions/qa-lab/src/bus-state.test.ts:5: } from "openclaw/plugin-sdk/qa-channel-protocol";
- extensions/qa-lab/src/bus-state.test.ts:25: "qa-channel target prefixes must be lowercase",
- extensions/qa-lab/src/bus-state.test.ts:236: "invalid qa-channel conversation kind: private",
- extensions/qa-lab/src/bus-state.ts:19: } from "openclaw/plugin-sdk/qa-channel-protocol";
- extensions/qa-lab/src/bus-state.ts:37: throw new Error(invalid qa-channel conversation kind: ${String(rawKind)});
- extensions/qa-lab/src/bus-waiters.ts:8: } from "openclaw/plugin-sdk/qa-channel-protocol";
- extensions/qa-lab/src/ci-smoke-plan.test.ts:137: (scenario) => scenario.id === "control-ui-qa-channel-image-roundtrip",
- extensions/qa-lab/src/ci-smoke-plan.test.ts:150: expect(hostedScenario.execution).toMatchObject({ kind: "flow", channel: "qa-channel" });

Còn 610 dòng trong evidence JSON.

## raft

Thư mục: `extensions/raft`. Manifest: channels=["raft"], providers=[].

Không phát hiện import tĩnh từ phần giữ lại; điều này không bảo đảm build/runtime an toàn. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

Không phát hiện.

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:140: | Agent or task flow      | a2a, acpx, advisor, llm-task, mcp-events, raft, reef                                               |
- extensions/ICON_SOURCES.md:145: | raft                   | [Shared OpenClaw mascot](../ui/public/favicon.svg)                                                                                                                                                                   
- package.json:380: "!dist/extensions/raft/**",
- scripts/generate-plugin-inventory-doc.mts:66: "raft",
- scripts/generate-plugin-inventory-doc.mts:203: ["raft", "Raft"],
- scripts/lib/official-external-channel-catalog.json:20: {"name":"@openclaw/raft","version":"2026.12.10","description":"OpenClaw Raft channel plugin for Raft CLI wake bridges.","source":"official","kind":"channel","openclaw":{"channelConfigs":{"raft":{"label":"Raft","description":"Raft External A
- scripts/lib/optional-bundled-clusters.mjs:9: "raft",
- scripts/plugin-npm-security-scan.mts:65: ["dist:@openclaw/raft:dangerous-exec:dist/channel-plugin-api.js", 1],
- scripts/plugin-npm-security-scan.mts:66: ["source:@openclaw/raft:dangerous-exec:src/gateway.ts", 1],
- scripts/qa/maturity-inventory.mts:21: "raft",
- src/channels/bundled-channel-ids.generated.ts:92: channelId: "raft",
- src/channels/bundled-channel-registration.generated.ts:87: channelId: "raft",
- src/config/bundled-channel-config-metadata.generated.ts:71: '{"pluginId":"raft","channelId":"raft","order":72,"channelEnvVars":["RAFT_PROFILE"],"label":"Raft","description":"Raft CLI wake bridge for human and agent collaboration.","schema":{"$schema":"http://json-schema.org/draft-07/schema#","type":
- src/config/bundled-channel-config-metadata.generated.ts:348: pluginId: "raft",
- src/config/bundled-channel-config-metadata.generated.ts:349: channelId: "raft",
- test/vitest/vitest.extension-database-workers-paths.mjs:172: "extensions/raft/src/gateway.test.ts",



## reef

Thư mục: `extensions/reef`. Manifest: channels=["reef"], providers=[].

Không phát hiện import tĩnh từ phần giữ lại; điều này không bảo đảm build/runtime an toàn. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

Không phát hiện.

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:140: | Agent or task flow      | a2a, acpx, advisor, llm-task, mcp-events, raft, reef                                               |
- extensions/ICON_SOURCES.md:146: | reef                   | [First-party source](https://github.com/openclaw/openclaw/blob/8bc0c3876ebcabc7596b809f168f44200d22a648/extensions/lobster/assets/icon.png)                                                                          
- extensions/mcp-relay/README.md:40: | Identity precedent                 | Reef stores private keys in plugin-scoped SQLite; this plugin uses Ed25519 PKCS8 and node:crypto | extensions/reef/src/state.ts; no private Reef imports                                             
- extensions/mcp-relay/README.md:41: | Outbound WebSocket                 | WebSocket from plugin-sdk/websocket-runtime                                                    | src/plugin-sdk/websocket-runtime.ts; extensions/reef/src/transport.ts                           
- packages/gateway-protocol/src/schema/agent.test.ts:74: channel: "reef",
- scripts/e2e/system-agent-first-run-spec.json:4: "agentWorkspaceName": "openclaw-reef-workspace",
- scripts/e2e/system-agent-first-run-spec.json:6: "dockerAgentWorkspace": "/tmp/openclaw-reef",
- scripts/e2e/system-agent-first-run-spec.json:7: "agentId": "reef",
- scripts/lib/bundled-runtime-sidecar-paths.json:11: "dist/extensions/reef/runtime-api.js",
- scripts/lib/ci-proof-test-inventory.mts:564: "extensions/reef/doctor-contract-api.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:565: "extensions/reef/src/replay-state.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:566: "extensions/reef/src/state.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:567: "extensions/reef/src/trust-store.test.ts",
- scripts/lib/ci-test-tier-policy.mts:301: "extensions/reef/src/inbox-cursor.test.ts",
- scripts/lib/ci-test-tier-policy.mts:302: "extensions/reef/src/setup.test.ts",
- scripts/lib/type-assertion-guard-scope.mjs:79: "extensions/reef/protocol/envelope.ts",
- scripts/perf/model-fallback-activation-inputs.ts:48: const channels = ["clickclack", "discord", "nextcloud-talk", "reef", "slack", "x"];
- scripts/perf/plugin-auto-enable-materialize.ts:34: const channels = ["clickclack", "discord", "nextcloud-talk", "reef", "slack", "x"];
- scripts/perf/plugin-state-claims-measure.ts:50: { plugin: "reef", namespace: "delivered", value: { id: "synthetic" }, ttlMs: 31 * 24 * hour },
- scripts/perf/plugin-state-polling.mts:8: import { createAuditEntry } from "../../extensions/reef/protocol/audit.js";
- scripts/perf/plugin-state-polling.mts:9: import { canonicalBytes, sha256Hex } from "../../extensions/reef/protocol/canonical.js";
- scripts/perf/plugin-state-polling.mts:10: import { base64url } from "../../extensions/reef/protocol/encoding.js";
- scripts/perf/plugin-state-polling.mts:11: import { bodyHash, seal } from "../../extensions/reef/protocol/envelope.js";
- scripts/perf/plugin-state-polling.mts:12: import { generateIdentity } from "../../extensions/reef/protocol/identity.js";
- scripts/perf/plugin-state-polling.mts:13: import { signReceipt } from "../../extensions/reef/protocol/receipts.js";
- scripts/perf/plugin-state-polling.mts:20: } from "../../extensions/reef/src/audit-state-format.js";
- scripts/perf/plugin-state-polling.mts:24: } from "../../extensions/reef/src/trust-store-format.js";
- scripts/perf/plugin-state-polling.mts:213: plugins: { enabled: true, allow: ["reef"], entries: { reef: { enabled: true } } },
- scripts/perf/plugin-state-polling.mts:215: reef: {
- scripts/perf/plugin-state-polling.mts:250: pluginId = "reef",
- scripts/perf/plugin-state-polling.mts:275: const deliveries = createPluginStateKeyedStoreV2("reef", REEF_DELIVERY_STORE_OPTIONS, {
- scripts/perf/plugin-state-polling.mts:325: "reef",
- scripts/perf/plugin-state-polling.mts:480: "reef",
- scripts/perf/plugin-state-polling.mts:485: "reef",
- scripts/perf/reef-device-sign-measure.ts:12: const owner = new URL("../../extensions/reef/protocol/identity.ts", import.meta.url);

Còn 433 dòng trong evidence JSON.

## signal

Thư mục: `extensions/signal`. Manifest: channels=["signal"], providers=[].

Không phát hiện import tĩnh từ phần giữ lại; điều này không bảo đảm build/runtime an toàn. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

Không phát hiện.

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:107: | signal                 | [simple-icons@16.31.0](https://www.npmjs.com/package/simple-icons/v/16.31.0) | signal.svg         |
- extensions/ICON_SOURCES.md:153: | signal                 | [Licensed brand geometry](signal/assets/activity.svg)                                                                                                                                                                
- extensions/acpx/index.test.ts:332: async ({ agent, provider, lifecycle, image }, { signal }) => {
- extensions/acpx/index.test.ts:379: await withinTest(Promise.race([receipts.waitFor(entered, ""), catalog]), signal);
- extensions/acpx/src/adapter-wrapper-script.test-support.ts:11: child.kill = (signal) => { signals.push([child.pid, signal]); child.killed = true; };
- extensions/acpx/src/adapter-wrapper-script.test-support.ts:17: process.kill = (pid, signal) => { signals.push([pid, signal]); return true; };
- extensions/acpx/src/adapter-wrapper-script.ts:389: for (const [signal, listener] of signalListeners) {
- extensions/acpx/src/adapter-wrapper-script.ts:390: process.off(signal, listener);
- extensions/acpx/src/adapter-wrapper-script.ts:395: function killChildTree(signal, options = {}) {
- extensions/acpx/src/adapter-wrapper-script.ts:403: process.kill(-child.pid, signal);
- extensions/acpx/src/adapter-wrapper-script.ts:409: child.kill(signal);
- extensions/acpx/src/adapter-wrapper-script.ts:413: for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"]) {
- extensions/acpx/src/adapter-wrapper-script.ts:414: const listener = () => killChildTree(signal);
- extensions/acpx/src/adapter-wrapper-script.ts:415: signalListeners.set(signal, listener);
- extensions/acpx/src/adapter-wrapper-script.ts:416: process.on(signal, listener);
- extensions/acpx/src/adapter-wrapper-script.ts:440: // a forced fallback signal after SIGTERM.
- extensions/acpx/src/adapter-wrapper-script.ts:458: child.on("exit", (code, signal) => {
- extensions/acpx/src/adapter-wrapper-script.ts:468: childExitCode = signal ? 1 : 0;
- extensions/acpx/src/agy-contained.ts:278: signal: AbortSignal;
- extensions/acpx/src/agy-contained.ts:290: signal: params.signal,
- extensions/acpx/src/harness-attempt.agent-end.test.ts:212: generationSignal: new AbortController().signal,
- extensions/acpx/src/harness-attempt.agent-end.test.ts:303: withTools(makeInput({ abortSignal: abort.signal, modelId: "selected" })),
- extensions/acpx/src/harness-attempt.agent-end.test.ts:429: const result = await runToolsTurn(makeInput({ abortSignal: abort.signal }), runtime);
- extensions/acpx/src/harness-attempt.agent-end.test.ts:554: const result = await runToolsTurn(makeInput({ abortSignal: controller.signal }), runtime);
- extensions/acpx/src/harness-attempt.agent-end.test.ts:566: const result = await runToolsTurn(makeInput({ abortSignal: controller.signal }));
- extensions/acpx/src/harness-attempt.agent-end.test.ts:664: toolsMock.open.mockResolvedValue({ ...loopback(), finalSourceReplySignal: delivered.signal });
- extensions/acpx/src/harness-attempt.agent-end.test.ts:669: turn.signal?.addEventListener("abort", () => resolve(), { once: true });
- extensions/acpx/src/harness-attempt.agent-end.test.ts:674: expect(turn.signal?.aborted).toBe(false);
- extensions/acpx/src/harness-attempt.agent-end.test.ts:853: makeInput({ abortSignal: controller.signal, requestedThinkLevel: "high" }),
- extensions/acpx/src/harness-attempt.agent-end.test.ts:879: { signal: new AbortController().signal },
- extensions/acpx/src/harness-attempt.agent-end.test.ts:951: status.mockImplementationOnce(async ({ signal }) => {
- extensions/acpx/src/harness-attempt.agent-end.test.ts:953: signal?.addEventListener("abort", () => resolve(), { once: true });
- extensions/acpx/src/harness-attempt.agent-end.test.ts:1041: (params: { turn: { signal: AbortSignal } }) =>
- extensions/acpx/src/harness-attempt.agent-end.test.ts:1043: if (params.turn.signal.aborted) {
- extensions/acpx/src/harness-attempt.agent-end.test.ts:1048: params.turn.signal.addEventListener("abort", () => reject(new Error("turn aborted")), {

Còn 53385 dòng trong evidence JSON.

## slack

Thư mục: `extensions/slack`. Manifest: channels=["slack"], providers=[].

Build có nguy cơ lỗi do import tới file bị xóa; runtime lỗi nếu đường dẫn đó được thực thi. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ hoặc chuyển các import dưới đây và cập nhật test tương ứng; gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

- `extensions/qa-lab/src/live-transports/slack/slack-live.contracts.ts:7` → `extensions/slack/test-api.ts`
- `extensions/qa-lab/src/live-transports/slack/slack-plugin.runtime.ts:3` → `extensions/slack/test-api.ts`
- `extensions/qa-lab/src/live-transports/slack/adapter.runtime.test.ts:50` → `extensions/slack/test-api.ts` (dynamic import)
- `extensions/qa-lab/src/live-transports/slack/slack-live.runtime.test.ts:26` → `extensions/slack/test-api.ts` (dynamic import)

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:108: | slack                  | [simple-icons@13.21.0](https://www.npmjs.com/package/simple-icons/v/13.21.0) | slack.svg          |
- extensions/ICON_SOURCES.md:154: | slack                  | [First-party source](https://a.slack-edge.com/80588/marketing/img/icons/icon_slack_hash_colored.png)                                                                                                                 
- extensions/active-memory/index.test.ts:1682: route: { channel: "slack" },
- extensions/active-memory/index.test.ts:1683: context: { channel: "slack" },
- extensions/active-memory/index.test.ts:1684: origin: { provider: "slack" },
- extensions/active-memory/index.test.ts:1698: expectEmbeddedChannel("slack");
- extensions/agentsapi/README.md:417: "slack": {
- extensions/agentsapi/README.md:420: "pluginName": "slack"
- extensions/agentsapi/agentsapi-tools.test.ts:146: channel: "slack",
- extensions/agentsapi/agentsapi-tools.test.ts:157: { tool: "message", provider: "slack", to: "C123", text: "Outbound text" },
- extensions/browser/src/browser/act-policy.test.ts:49: it("budgets action and verification defaults and adds outer slack once", () => {
- extensions/browser/src/browser/act-policy.test.ts:126: it("saturates aggregate and slack arithmetic at the timer limit", () => {
- extensions/browser/src/browser/client-actions-core.downloads.test.ts:35: it("adds transport slack to an explicit wait and preserves profile routing", async () => {
- extensions/browser/src/browser/client-actions-core.hooks.test.ts:15: it("adds transport slack to an atomic file chooser upload", async () => {
- extensions/browser/src/cli/browser-cli-actions-input/register.files-downloads.test.ts:74: it("uses custom download timeouts as the inner wait plus outer slack", async () => {
- extensions/browser/src/cli/browser-cli-actions-input/register.form-wait-eval.test.ts:91: it("budgets every supplied wait condition before adding transport slack", async () => {
- extensions/codex/doctor-contract-api.test.ts:779: plugins: { "google-calendar": policy("on-request"), slack: policy(false) },
- extensions/codex/doctor-contract-api.test.ts:792: plugins: { "google-calendar": policy("auto"), slack: policy(false) },
- extensions/codex/src/app-server/app-inventory-cache.test.ts:168: const apps = [app("google-calendar-app"), app("unrelated-slack-app")];
- extensions/codex/src/app-server/app-inventory-cache.test.ts:205: ["app/read", { appIds: ["google-calendar-app", "unrelated-slack-app"], includeTools: true }],
- extensions/codex/src/app-server/app-inventory-cache.test.ts:211: const apps = [app("google-calendar-app"), app("unrelated-slack-app")];
- extensions/codex/src/app-server/config.test.ts:632: slack: {
- extensions/codex/src/app-server/config.test.ts:633: ...marketplacePlugin("slack"),
- extensions/codex/src/app-server/config.test.ts:652: pluginPolicy("slack", false, "deny"),
- extensions/codex/src/app-server/dynamic-tools.test.ts:771: pluginId: "slack",
- extensions/codex/src/app-server/dynamic-tools.test.ts:773: id: "slack",
- extensions/codex/src/app-server/dynamic-tools.test.ts:807: currentChannelProvider: "slack",
- extensions/codex/src/app-server/dynamic-tools.test.ts:826: provider: "slack",
- extensions/codex/src/app-server/dynamic-tools.test.ts:1314: { layout: "state-only", prefix: "codex-remote-slack-upload-" },
- extensions/codex/src/app-server/dynamic-tools.test.ts:1317: const relativePath = "reports/slack-upload.txt";
- extensions/codex/src/app-server/dynamic-tools.test.ts:1352: channel: "slack",
- extensions/codex/src/app-server/dynamic-tools.test.ts:1364: provider: "slack",
- extensions/codex/src/app-server/plugin-inventory.test.ts:43: pluginInstalled([activePlugin("google-calendar"), activePlugin("slack")]),
- extensions/codex/src/app-server/plugin-inventory.test.ts:50: slack: curatedPlugin("slack", { enabled: false }),
- extensions/codex/src/app-server/plugin-thread-config.test.ts:831: { ...appInfo("slack", true), name: "Slack" },

Còn 3292 dòng trong evidence JSON.

## sms

Thư mục: `extensions/sms`. Manifest: channels=["sms"], providers=[].

Không phát hiện import tĩnh từ phần giữ lại; điều này không bảo đảm build/runtime an toàn. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

Không phát hiện.

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:142: | Chat and meetings       | buzz, clickclack, feishu, irc, nostr, sms, synology-chat, tlon, zoom-meetings                  |
- extensions/ICON_SOURCES.md:155: | sms                    | [source](https://www.twilio.com/content/dam/twilio-com/core-assets/social/apple-touch-icon.png)                                                                                                                      
- extensions/ICON_SOURCES.md:177: | voice-call             | [extensions/sms/assets/icon.png](../extensions/sms/assets/icon.png)                                                                                                                                                  
- package.json:391: "!dist/extensions/sms/**",
- packages/gateway-protocol/src/schema/config.test.ts:23: "channels.sms.fromNumber": {
- packages/gateway-protocol/src/schema/config.test.ts:24: docsUrl: "https://docs.openclaw.ai/channels/sms",
- packages/normalization-core/src/format.test.ts:10: ] as const)("buckets %sms directly from elapsed milliseconds", (durationMs, expected) => {
- scripts/lib/ci-proof-test-inventory.mts:604: "extensions/sms/src/channel.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:605: "extensions/sms/src/inbound.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:606: "extensions/sms/src/ingress-spool.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:607: "extensions/sms/src/media-limits.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:608: "extensions/sms/src/media.test.ts",
- scripts/lib/official-external-channel-catalog.json:9: {"name":"@openclaw/imessage","version":"2026.12.10","description":"OpenClaw iMessage channel plugin using imsg on a signed-in Mac","source":"official","kind":"channel","openclaw":{"channel":{"id":"imessage","approvalFlags":["native"],"label
- scripts/lib/official-external-channel-catalog.json:23: {"name":"@openclaw/sms","version":"2026.12.10","description":"OpenClaw SMS/MMS channel plugin for Twilio messages.","source":"official","kind":"channel","openclaw":{"channel":{"id":"sms","configuredState":{"env":{"anyOf":["TWILIO_ACCOUNT_SI
- scripts/lib/type-assertion-guard-scope.mjs:87: "extensions/sms/src/channel.ts",
- scripts/perf/pairing-channel-attribution.mts:53: const dmPolicy = channel === "line" || channel === "sms" ? "allowlist" : "pairing";
- scripts/perf/pairing-extra-transports.mts:38: "sms",
- scripts/perf/pairing-extra-transports.mts:391: function deniedWebhookTransport(channel: "line" | "sms"): QaTransportAdapter {
- scripts/perf/pairing-extra-transports.mts:412: sms: {
- scripts/protocol-gen-kotlin.ts:82: ["Sms", "sms"],
- scripts/protocol-gen-kotlin.ts:101: enumSpec("OpenClawSmsCommand", "sms.", [
- scripts/qa/maturity-inventory.mts:23: "sms",
- scripts/test-built-plugin-singleton.mts:134: "sms",
- scripts/test-built-plugin-singleton.mts:159: allow: ["sms"],
- scripts/test-built-plugin-singleton.mts:160: entries: { sms: { enabled: true } },
- scripts/test-built-plugin-singleton.mts:169: { cache: false, onlyPluginIds: ["sms"] },
- scripts/test-built-plugin-singleton.mts:172: const smsRecord = smsRegistry.plugins.find((entry: { id: string }) => entry.id === "sms");
- scripts/test-built-plugin-singleton.mts:193: target.replaceAll("\\", "/").includes("/extensions/sms/"),
- scripts/test-projects.test-support.mts:783: "extensions/sms/src/send.test.ts",
- src/agents/embedded-agent-runner/run/failover-retry-controller.test.ts:325: "bounds shared TPM recovery across a %sms wall-clock step by retries and elapsed waiting",
- src/agents/embedded-agent-runner/run/lane-controller.test.ts:677: "preserves %s classification after %sms while retaining raw capacity",
- src/channels/bundled-channel-ids.generated.ts:109: channelId: "sms",
- src/channels/bundled-channel-registration.generated.ts:107: channelId: "sms",
- src/cli/program/message/helpers.test.ts:313: await runSendAction({ channel: "sms" });
- src/cli/program/message/helpers.test.ts:316: expect.objectContaining({ channel: "sms", action: "send" }),

Còn 58 dòng trong evidence JSON.

## synology-chat

Thư mục: `extensions/synology-chat`. Manifest: channels=["synology-chat"], providers=[].

Không phát hiện import tĩnh từ phần giữ lại; điều này không bảo đảm build/runtime an toàn. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

Không phát hiện.

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:142: | Chat and meetings       | buzz, clickclack, feishu, irc, nostr, sms, synology-chat, tlon, zoom-meetings                  |
- extensions/ICON_SOURCES.md:158: | synology-chat          | [source](https://apps.apple.com/us/app/id1121875041) · [asset](https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/ee/fa/df/eefadfa0-e40f-6c85-74d6-7c02d43fd701/AppIcon-0-0-1x_U007emarketing-0-6-0-85-220.png/512
- extensions/policy/src/doctor/register.ingress-and-secrets.test-utils.ts:281: ["synology-chat", { token: "synology-token" }],
- extensions/policy/src/policy-state-tool-posture.ts:216: "synology-chat": ["token"],
- package.json:395: "!dist/extensions/synology-chat/**",
- scripts/check-channel-agnostic-boundaries.mts:65: "synology-chat",
- scripts/lib/ci-policy-test-watch.mts:1433: "extensions/synology-chat/openclaw.plugin.json",
- scripts/lib/ci-policy-test-watch.mts:1434: "extensions/synology-chat/src/config-schema.ts",
- scripts/lib/ci-proof-test-inventory.mts:609: "extensions/synology-chat/src/client.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:610: "extensions/synology-chat/src/outbound-media.test.ts",
- scripts/lib/ci-test-tier-policy.mts:309: "extensions/synology-chat/src/webhook-ingress.test.ts",
- scripts/lib/official-external-channel-catalog.json:24: {"name":"@openclaw/synology-chat","version":"2026.12.10","description":"Synology Chat channel plugin for OpenClaw channels and direct messages.","source":"official","kind":"channel","openclaw":{"channel":{"id":"synology-chat","configuredSta
- scripts/lib/type-assertion-guard-scope.mjs:88: "extensions/synology-chat/src/channel.ts",
- scripts/lib/type-assertion-guard-scope.mjs:89: "extensions/synology-chat/src/test-http-utils.ts",
- scripts/qa/maturity-inventory.mts:24: "synology-chat",
- scripts/qa/render-maturity-docs.ts:210: "community-channels": ["mattermost-line-irc-nextcloud-talk-nostr-twitch-tlon-synology-chat"],
- src/channels/bundled-channel-ids.generated.ts:114: channelId: "synology-chat",
- src/channels/bundled-channel-registration.generated.ts:112: channelId: "synology-chat",
- src/channels/message/send.test.ts:197: channel: "synology-chat",
- src/channels/message/send.test.ts:211: channel: "synology-chat",
- src/channels/plugins/contracts/channel-import-guardrails.test.ts:36: nextcloud-talk signal slack synology-chat telegram tlon twitch whatsapp zalo zalouser.split(
- src/channels/plugins/contracts/channel-import-guardrails.test.ts:108: nostr ollama copilot-proxy sglang zai signal synology-chat talk-voice telegram tlon voice-call
- src/channels/plugins/contracts/test-helpers/surface-contract-registry.ts:38: "synology-chat",
- src/config/bundled-channel-config-metadata.generated.ts:88: '{"pluginId":"synology-chat","channelId":"synology-chat","order":90,"channelEnvVars":["SYNOLOGY_CHAT_INCOMING_URL","SYNOLOGY_CHAT_TOKEN"],"label":"Synology Chat","description":"Connect your Synology NAS Chat to OpenClaw with full agent capa
- src/config/bundled-channel-config-metadata.generated.ts:413: pluginId: "synology-chat",
- src/config/bundled-channel-config-metadata.generated.ts:414: channelId: "synology-chat",
- src/cron/delivery.test.ts:17: ["synology-chat", "synology_chat", "synology"],
- src/cron/delivery.test.ts:67: for (const to of ["synology-chat:123", "synology_chat:123", "synology:123"]) {
- src/cron/delivery.test.ts:70: ).toMatchObject({ mode: "announce", channel: "synology-chat", to });
- src/flows/channel-setup.status.ts:68: "synology-chat": "wizard.channelsPrimer.blurbs.synologyChat",
- src/gateway/config-reload-plan.test.ts:364: "synology-chat",
- src/gateway/config-reload-plan.test.ts:395: ["env.vars.SYNOLOGY_ALLOWED_USER_IDS", "synology-chat"],
- src/gateway/config-reload-plan.test.ts:396: ["env.vars.SYNOLOGY_RATE_LIMIT", "synology-chat"],
- src/gateway/config-reload-plan.ts:107: ["SYNOLOGY_", "synology-chat"],
- src/gateway/server-methods/cron.validation.test-support.ts:39: ["synology-chat", ["synology-chat", "synology_chat", "synology"]],

Còn 53 dòng trong evidence JSON.

## telegram

Thư mục: `extensions/telegram`. Manifest: channels=["telegram"], providers=[].

Không phát hiện import tĩnh từ phần giữ lại; điều này không bảo đảm build/runtime an toàn. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

Không phát hiện.

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:110: | telegram               | [simple-icons@16.31.0](https://www.npmjs.com/package/simple-icons/v/16.31.0) | telegram.svg       |
- extensions/ICON_SOURCES.md:164: | telegram               | [Licensed brand geometry](telegram/assets/activity.svg)                                                                                                                                                              
- extensions/acpx/src/harness-attempt.agent-end.test.ts:896: const target = { tool: "message", provider: "telegram", to: "123" };
- extensions/acpx/src/harness-attempt.agent-end.test.ts:1077: makeInput({ messageChannel: "telegram", messageProvider: "telegram" }),
- extensions/active-memory/index.memory-provider.test-support.ts:40: sessionKey: "agent:main:telegram:direct:owner",
- extensions/active-memory/index.memory-provider.test-support.ts:42: messageProvider: "telegram",
- extensions/active-memory/index.memory-provider.test-support.ts:61: { ...ownerContext, sessionKey: agent:main:telegram:${kind}:owner },
- extensions/active-memory/index.memory-provider.test-support.ts:226: sessionKey: "agent:main:telegram:direct:owner",
- extensions/active-memory/index.memory-provider.test-support.ts:228: messageProvider: "telegram",
- extensions/active-memory/index.memory-provider.test-support.ts:249: sessionKey: "agent:main:telegram:direct:owner",
- extensions/active-memory/index.memory-provider.test-support.ts:250: messageProvider: "telegram",
- extensions/active-memory/index.test.ts:793: sessionKey: "agent:main:telegram:direct:12345",
- extensions/active-memory/index.test.ts:794: messageProvider: "telegram",
- extensions/active-memory/index.test.ts:805: sessionKey: "agent:main:telegram:direct:shared",
- extensions/active-memory/index.test.ts:806: messageProvider: "telegram",
- extensions/active-memory/index.test.ts:860: sessionKey: "agent:main:telegram:direct:12345:thread:99",
- extensions/active-memory/index.test.ts:861: messageProvider: "telegram",
- extensions/active-memory/index.test.ts:862: channelId: "telegram",
- extensions/active-memory/index.test.ts:894: /^agent:main:telegram:direct:12345:thread:99:active-memory:[a-f0-9]{12}$/,
- extensions/active-memory/index.test.ts:1088: sessionKey: "agent:main:telegram:direct:owner",
- extensions/active-memory/index.test.ts:1089: messageProvider: "telegram",
- extensions/active-memory/index.test.ts:1127: "telegram:direct:owner",
- extensions/active-memory/index.test.ts:1134: "telegram:direct:owner",
- extensions/active-memory/index.test.ts:1149: messageProvider: external ? "telegram" : undefined,
- extensions/active-memory/index.test.ts:1172: const sessionKey = "agent:personal:telegram:direct:owner";
- extensions/active-memory/index.test.ts:1178: messageProvider: "telegram",
- extensions/active-memory/index.test.ts:1194: expectEmbeddedChannel("telegram");
- extensions/active-memory/index.test.ts:1205: const directSessionKey = "agent:personal:telegram:direct:owner";
- extensions/active-memory/index.test.ts:1211: messageProvider: "telegram",
- extensions/active-memory/index.test.ts:1222: sessionKey: "agent:personal:telegram:group:family",
- extensions/active-memory/index.test.ts:1223: messageProvider: "telegram",
- extensions/active-memory/index.test.ts:1290: { channel: "telegram", senderIsOwner: false, args: "off --global" },
- extensions/active-memory/index.test.ts:1291: { channel: "telegram", senderIsOwner: false, args: "on --global" },
- extensions/active-memory/index.test.ts:1392: messageProvider: "telegram",
- extensions/active-memory/index.test.ts:1393: channelId: "telegram",

Còn 8103 dòng trong evidence JSON.

## tlon

Thư mục: `extensions/tlon`. Manifest: channels=["tlon"], providers=[].

Không phát hiện import tĩnh từ phần giữ lại; điều này không bảo đảm build/runtime an toàn. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

Không phát hiện.

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:142: | Chat and meetings       | buzz, clickclack, feishu, irc, nostr, sms, synology-chat, tlon, zoom-meetings                  |
- extensions/ICON_SOURCES.md:166: | tlon                   | [source](https://apps.apple.com/us/app/id6451392109) · [asset](https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/99/e7/ed/99e7ed4f-0e11-209d-59e7-1942bcd22e07/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/512x512bb
- extensions/policy/src/doctor/register.ingress-and-secrets.test-utils.ts:283: ["tlon", { ship: "zod" }],
- extensions/policy/src/policy-state-tool-posture.ts:218: tlon: ["ship"],
- package.json:401: "!dist/extensions/tlon/**",
- pnpm-workspace.yaml:99: "@tloncorp/tlon-skill": true
- scripts/check-channel-agnostic-boundaries.mts:67: "tlon",
- scripts/lib/ci-proof-test-inventory.mts:644: "extensions/tlon/src/channel.message-adapter.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:645: "extensions/tlon/src/channel.runtime.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:646: "extensions/tlon/src/monitor/approval.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:647: "extensions/tlon/src/monitor/index.history.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:648: "extensions/tlon/src/outbound-tool-trace-sanitize.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:649: "extensions/tlon/src/urbit/fetch.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:650: "extensions/tlon/src/urbit/send.test.ts",
- scripts/lib/ci-test-tier-policy.mts:327: "extensions/tlon/src/monitor/index.test.ts",
- scripts/lib/ci-test-tier-policy.mts:328: "extensions/tlon/src/outbound.loopback.test.ts",
- scripts/lib/ci-test-tier-policy.mts:329: "extensions/tlon/src/outbound.media-authority.test.ts",
- scripts/lib/official-external-channel-catalog.json:25: {"name":"@openclaw/tlon","version":"2026.12.10","description":"OpenClaw Tlon/Urbit channel plugin for chat workflows.","source":"official","kind":"channel","openclaw":{"channel":{"id":"tlon","label":"Tlon","selectionLabel":"Tlon (Urbit)","d
- scripts/lib/optional-bundled-clusters.mjs:10: "tlon",
- scripts/qa/maturity-inventory.mts:25: "tlon",
- scripts/qa/render-maturity-docs.ts:210: "community-channels": ["mattermost-line-irc-nextcloud-talk-nostr-twitch-tlon-synology-chat"],
- src/auto-reply/reply/followup-delivery.channel.test.ts:494: origin: "tlon",
- src/auto-reply/reply/followup-delivery.channel.test.ts:576: createChannelPlugin("tlon"),
- src/auto-reply/reply/followup-delivery.channel.test.ts:586: turn.queued.originatingChatType = channel === "tlon" ? "group" : "direct";
- src/channels/bundled-channel-ids.generated.ts:123: channelId: "tlon",
- src/channels/bundled-channel-registration.generated.ts:122: channelId: "tlon",
- src/channels/plugins/contracts/channel-import-guardrails.test.ts:36: nextcloud-talk signal slack synology-chat telegram tlon twitch whatsapp zalo zalouser.split(
- src/channels/plugins/contracts/channel-import-guardrails.test.ts:92: ["tlon", "src/config-schema.ts", [/["']openclaw\/plugin-sdk\/core["']/]],
- src/channels/plugins/contracts/channel-import-guardrails.test.ts:108: nostr ollama copilot-proxy sglang zai signal synology-chat talk-voice telegram tlon voice-call
- src/channels/turn/run-channel-turn.delivery.test.ts:665: sendDurableMessageBatch.mockResolvedValueOnce(createDurableSendResult(["tlon-1"]));
- src/channels/turn/run-channel-turn.delivery.test.ts:689: { channel: "tlon", accountId: "acct" },
- src/channels/turn/run-channel-turn.delivery.test.ts:694: channel: "tlon",
- src/channels/turn/run-channel-turn.delivery.test.ts:710: const support: DurableSupportRequest = { channel: "tlon", requirements: { text: true } };
- src/channels/turn/run-channel-turn.delivery.test.ts:717: expect(capture.getResult()).toMatchObject({ messageIds: ["tlon-1"], visibleReplySent: true });
- src/commands/doctor/shared/legacy-config-migrations.runtime.tier-eval.ts:197: "tlon",

Còn 37 dòng trong evidence JSON.

## twitch

Thư mục: `extensions/twitch`. Manifest: channels=["twitch"], providers=[].

Không phát hiện import tĩnh từ phần giữ lại; điều này không bảo đảm build/runtime an toàn. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

Không phát hiện.

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:111: | twitch                 | [simple-icons@16.31.0](https://www.npmjs.com/package/simple-icons/v/16.31.0) | twitch.svg         |
- extensions/ICON_SOURCES.md:170: | twitch                 | [Licensed brand geometry](twitch/assets/activity.svg)                                                                                                                                                                
- extensions/policy/src/doctor/register.ingress-and-secrets.test-utils.ts:284: ["twitch", { username: "openclaw" }],
- extensions/policy/src/policy-state-tool-posture.ts:219: twitch: ["username"],
- package.json:402: "!dist/extensions/twitch/**",
- scripts/check-channel-agnostic-boundaries.mts:68: "twitch",
- scripts/generate-plugin-inventory-doc.mts:209: ["twitch", "Twitch"],
- scripts/lib/ci-proof-test-inventory.mts:3644: "test/twitch-message-tool-delivery.test.ts",
- scripts/lib/ci-test-tier-policy.mts:330: "extensions/twitch/src/twitch-ingress.test.ts",
- scripts/lib/official-external-channel-catalog.json:26: {"name":"@openclaw/twitch","version":"2026.12.10","description":"OpenClaw Twitch channel plugin for chat and moderation workflows.","source":"official","kind":"channel","openclaw":{"channel":{"id":"twitch","configuredState":{"env":{"anyOf":
- scripts/lib/optional-bundled-clusters.mjs:11: "twitch",
- scripts/qa/maturity-inventory.mts:26: "twitch",
- scripts/qa/render-maturity-docs.ts:210: "community-channels": ["mattermost-line-irc-nextcloud-talk-nostr-twitch-tlon-synology-chat"],
- scripts/test-live-shard.mts:39: ["extensions/twitch/src/plugin.live.test.ts", ["TWITCH_LIVE_TEST"]],
- src/channels/bundled-channel-ids.generated.ts:128: channelId: "twitch",
- src/channels/bundled-channel-ids.generated.ts:129: aliases: ["twitch-chat"],
- src/channels/bundled-channel-registration.generated.ts:127: channelId: "twitch",
- src/channels/plugins/contracts/channel-import-guardrails.test.ts:36: nextcloud-talk signal slack synology-chat telegram tlon twitch whatsapp zalo zalouser.split(
- src/channels/plugins/contracts/channel-import-guardrails.test.ts:109: vllm whatsapp twitch xai zalo zalouser.split(/\s+/u);
- src/channels/plugins/contracts/plugin-shape.contract.test.ts:18: "twitch",
- src/cli/channels-list-catalog-row-discovery.test.ts:70: const OWNERLESS_CHANNEL_IDS = ["feishu", "googlechat", "matrix", "twitch"] as const;
- src/commands/configure.gateway.test.ts:24: { id: "twitch", label: "Twitch" },
- src/commands/configure.gateway.test.ts:343: { id: "twitch", label: "Twitch" },
- src/commands/doctor/shared/channel-plugin-blockers.test.ts:245: '- channels.twitch: channel is configured, but plugin "twitch" is installed but not enabled. Add plugins.entries.twitch.enabled=true. Fix plugin enablement before relying on setup guidance for this channel.',
- src/commands/doctor/shared/channel-plugin-blockers.test.ts:251: '- channels.twitch: channel is configured, but plugin "twitch" is not enabled and is omitted from plugins.allow. Add plugins.entries.twitch.enabled=true and include "twitch" in plugins.allow. Fix plugin enablement before relying on setup gu
- src/commands/doctor/shared/channel-plugin-blockers.test.ts:255: packagePlugin("twitch", "OPENCLAW_TWITCH_ACCESS_TOKEN", { origin: "bundled" }),
- src/commands/doctor/shared/channel-plugin-blockers.test.ts:258: expect(hits).toEqual([hit("twitch", reason)]);
- src/commands/doctor/shared/legacy-config-migrations.runtime.tier-eval.ts:198: "twitch",
- src/commands/status-all/channels-manifest-discovery.test.ts:28: const OWNERLESS_CHANNEL_IDS = ["feishu", "googlechat", "matrix", "twitch"] as const;
- src/config/bundled-channel-config-metadata.generated.ts:99: '{"pluginId":"twitch","channelId":"twitch","aliases":["twitch-chat"],"channelEnvVars":["OPENCLAW_TWITCH_ACCESS_TOKEN"],"label":"Twitch","description":"Twitch chat integration","schema":{"$schema":"http://json-schema.org/draft-07/schema#","a
- src/config/bundled-channel-config-metadata.generated.ts:453: pluginId: "twitch",
- src/config/bundled-channel-config-metadata.generated.ts:454: channelId: "twitch",
- src/config/bundled-channel-config-metadata.generated.ts:455: aliases: ["twitch-chat"],
- src/flows/channel-setup.status.ts:71: twitch: "wizard.channelsPrimer.blurbs.twitch",
- src/gateway/server-methods/send.test.ts:1129: id: "twitch",

Còn 102 dòng trong evidence JSON.

## whatsapp

Thư mục: `extensions/whatsapp`. Manifest: channels=["whatsapp"], providers=[].

Build có nguy cơ lỗi do import tới file bị xóa; runtime lỗi nếu đường dẫn đó được thực thi. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ hoặc chuyển các import dưới đây và cập nhật test tương ứng; gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

- `extensions/qa-lab/src/crabline-transport.ts:126` → `extensions/whatsapp/api.ts` (dynamic import)
- `extensions/qa-lab/src/live-transports/whatsapp/scenario-runtime.ts:2` → `extensions/whatsapp/api.ts` (type-only)
- `extensions/qa-lab/src/live-transports/whatsapp/scenario-environment.ts:1` → `extensions/whatsapp/api.ts` (type-only)
- `extensions/qa-lab/src/live-transports/whatsapp/whatsapp-live.contracts.ts:4` → `extensions/whatsapp/api.ts` (type-only)
- `extensions/qa-lab/src/live-transports/whatsapp/whatsapp-live.media.ts:2` → `extensions/whatsapp/api.ts` (type-only)
- `extensions/qa-lab/src/live-transports/whatsapp/whatsapp-live.observations.ts:1` → `extensions/whatsapp/api.ts` (type-only)
- `extensions/qa-lab/src/live-transports/whatsapp/whatsapp-live.driver.ts:5` → `extensions/whatsapp/api.ts`
- `extensions/qa-lab/src/live-transports/whatsapp/adapter.runtime.ts:3` → `extensions/whatsapp/api.ts` (type-only)
- `extensions/qa-lab/src/crabline-whatsapp-auth.test.ts:5` → `extensions/whatsapp/api.ts`
- `extensions/qa-lab/src/crabline-whatsapp-auth.test.ts:6` → `extensions/whatsapp/config-api.ts`
- `extensions/qa-lab/src/live-transports/whatsapp/adapter.runtime.test.ts:7` → `extensions/whatsapp/api.ts` (type-only)
- `extensions/qa-lab/src/live-transports/whatsapp/runtime.test-support.ts:8` → `extensions/whatsapp/api.ts` (type-only)
- `extensions/qa-lab/src/live-transports/whatsapp/whatsapp-live.config.test.ts:4` → `extensions/whatsapp/api.ts`
- `extensions/qa-lab/src/live-transports/whatsapp/whatsapp-live.runtime.test.ts:9` → `extensions/whatsapp/api.ts` (type-only)
- `extensions/qa-lab/src/live-transports/whatsapp/whatsapp-live.runtime.test.ts:10` → `extensions/whatsapp/channel-config-api.ts`

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:113: | whatsapp               | [simple-icons@16.31.0](https://www.npmjs.com/package/simple-icons/v/16.31.0) | whatsapp.svg       |
- extensions/ICON_SOURCES.md:183: | whatsapp               | [Licensed brand geometry](whatsapp/assets/activity.svg)                                                                                                                                                              
- extensions/codex/src/app-server/dynamic-tool-build.test.ts:1149: const receipt = { channel: "whatsapp", messageId: "synthetic-reply" };
- extensions/codex/src/app-server/dynamic-tool-build.test.ts:1153: id: "whatsapp",
- extensions/codex/src/app-server/dynamic-tool-build.test.ts:1168: { pluginId: "whatsapp", source: "test", plugin: channel },
- extensions/codex/src/app-server/dynamic-tool-build.test.ts:1180: channels: { whatsapp: { allowFrom: ["*"] } },
- extensions/codex/src/app-server/dynamic-tool-build.test.ts:1182: params.messageChannel = "whatsapp";
- extensions/codex/src/app-server/dynamic-tool-build.test.ts:1200: channel: "whatsapp",
- extensions/codex/src/app-server/run-attempt.test.ts:1730: channel: "whatsapp",
- extensions/codex/src/app-server/run-attempt.test.ts:1731: currentChannelId: "whatsapp:chat-wa",
- extensions/codex/src/app-server/side-question.test.ts:987: sandboxSessionKey: "agent:main:whatsapp:personal:direct:15555550123",
- extensions/codex/src/commands.detach.test.ts:852: const first = makeTarget("first", "whatsapp", "one", "thread-111");
- extensions/codex/src/commands.detach.test.ts:936: tags: { source: "openclaw-diagnostics", channel: "whatsapp" },
- extensions/device-pair/index.test.ts:266: ${"sends WhatsApp a real QR image attachment"} | ${"whatsapp"} | ${{ senderId: "+15551234567", accountId: "default" }}                                    | ${"+15551234567"}        | ${{ accountId: "default", verbose: false }}
- extensions/device-pair/index.ts:49: "whatsapp",
- extensions/device-pair/index.ts:543: ...(ctx.channel === "whatsapp" ? { verbose: false } : {}),
- extensions/memory-lancedb/memory-capture-sanitization.ts:66: /^(?:discord|imessage|line|mattermost|qqbot|signal|slack|telegram|whatsapp)(?:\s|$)/i;
- extensions/policy/src/doctor/register.sandbox-and-tools.test-utils.ts:561: elevated: { enabled: true, allowFrom: { whatsapp: ["+15550000001", 15550000002] } },
- extensions/policy/src/doctor/register.sandbox-and-tools.test-utils.ts:598: id: "tools-elevated-allow-from-whatsapp",
- extensions/policy/src/doctor/register.sandbox-and-tools.test-utils.ts:601: source: "oc://openclaw.config/tools/elevated/allowFrom/whatsapp",
- extensions/policy/src/policy-state-tool-posture.ts:220: whatsapp: ["authDir"],
- extensions/qa-lab/package.json:30: "@openclaw/whatsapp": "workspace:*",
- extensions/qa-lab/src/coverage-report.commands.test.ts:73: ["whatsapp-access-control-group-disabled", "live"],
- extensions/qa-lab/src/coverage-report.test.ts:523: ...findQaScenarioMatches(scenarios, "whatsapp-access-control-group-disabled"),
- extensions/qa-lab/src/coverage-report.test.ts:531: "--channel-driver live --channel whatsapp --scenario whatsapp-access-control-group-disabled",
- extensions/qa-lab/src/crabline-transport.test.ts:160: await withTransport("whatsapp", async (transport) => {
- extensions/qa-lab/src/crabline-transport.test.ts:162: expect(transport.requiredPluginIds).toEqual(["whatsapp"]);
- extensions/qa-lab/src/crabline-transport.test.ts:165: whatsapp: {
- extensions/qa-lab/src/crabline-transport.test.ts:176: "whatsapp",
- extensions/qa-lab/src/crabline-transport.test.ts:177: "15551234567@s.whatsapp.net",
- extensions/qa-lab/src/crabline-transport.test.ts:178: "15551234567@s.whatsapp.net",
- extensions/qa-lab/src/crabline-transport.test.ts:183: CRABLINE_WHATSAPP_RECORDER_PATH: expect.stringMatching(/whatsapp-provider-server\.jsonl$/u),
- extensions/qa-lab/src/crabline-transport.test.ts:184: CRABLINE_WHATSAPP_SELF_JID: "15550000000@s.whatsapp.net",
- extensions/qa-lab/src/crabline-transport.test.ts:195: await withTransport("whatsapp", async (transport) => {
- extensions/qa-lab/src/crabline-transport.test.ts:198: { id: "15557654321@s.whatsapp.net", kind: "direct" },

Còn 2077 dòng trong evidence JSON.

## x

Thư mục: `extensions/x`. Manifest: channels=["x"], providers=[].

Không phát hiện import tĩnh từ phần giữ lại; điều này không bảo đảm build/runtime an toàn. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

Không phát hiện.

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:114: | x                      | [simple-icons@16.31.0](https://www.npmjs.com/package/simple-icons/v/16.31.0) | x.svg              |
- extensions/ICON_SOURCES.md:185: | x                      | [Licensed brand geometry](x/assets/activity.svg) · [Pinned source](https://cdn.jsdelivr.net/npm/simple-icons@16.31.0/icons/x.svg)                                                                                    
- extensions/acpx/src/harness-attempt.agent-end.test.ts:1876: ["when the new prompt carries it over", 100_000, 70_000, "x".repeat(60_000)],
- extensions/acpx/src/harness-attempt.agent-end.test.ts:1890: ["right after a compaction", 90_000, "previous-user:acp-compact:x", [{ name: "compact" }]],
- extensions/acpx/src/harness-tool-calls.test.ts:182: rawInput: { ServerName: "openclaw", ToolName: "read", Arguments: { path: "/w/x" } },
- extensions/acpx/src/harness-tool-calls.test.ts:185: { ServerName: "openclaw", ToolName: "read", Arguments: { path: "/w/x" } },
- extensions/acpx/src/harness-tool-calls.test.ts:214: await observe("call-unknown-eager", { title: "mcp_openclaw_unknown", rawInput: { x: 1 } });
- extensions/acpx/src/harness-tool-calls.test.ts:243: ...pair("call-unknown-eager", "execute", { x: 1 }),
- extensions/acpx/src/harness-tool-calls.test.ts:290: rawInput: { ServerName: "openclaw", ToolName: "read", Arguments: { path: "/w/x" } },
- extensions/acpx/src/pi-session-catalog.test.ts:165: value: ${"x".repeat(19_989)}🎉,
- extensions/acpx/src/pi-session-upstream-activity.test.ts:60: upstreamRef: { filePath: /${"x".repeat(10_000)} },
- extensions/acpx/src/runtime.test.ts:477: ["reasoning alias", "reasoning_effort", "x-high", [["reasoning_effort", "xhigh"]]],
- extensions/acpx/src/runtime.ts:180: ["x-high", "xhigh"],
- extensions/active-memory/index.test.ts:917: ${label} ${"x".repeat(600_000)},
- extensions/active-memory/index.test.ts:2514: "x".repeat(400);
- extensions/active-memory/index.test.ts:2555: const sessionPrefix = agent:main: ${"x".repeat(287)};
- extensions/active-memory/index.test.ts:2556: const hugeSession = agent:main:\n${"x".repeat(287)}😀tail;
- extensions/active-memory/query.test.ts:32: [{ role: "user" as const, text: ${"x".repeat(119)}🚀tail }],
- extensions/active-memory/query.test.ts:33: ${"x".repeat(119)} why?,
- extensions/active-memory/query.test.ts:85: const latest = "x".repeat(4_000);
- extensions/active-memory/trigger-recall.test.ts:454: excerpt: ${index} ${"x".repeat(900)},
- extensions/active-memory/trigger-recall.test.ts:463: expect(rendered).not.toContain("3 x");
- extensions/admin-http-rpc/src/handler.test.ts:142: const oversized = "x".repeat(1024 * 1024 + 128 * 1024);
- extensions/agentsapi/agentsapi-client.test.ts:151: expect(request.headers.get("x-stainless-lang")).toBe("js");
- extensions/agentsapi/agentsapi-client.test.ts:152: expect(request.headers.get("x-attribution-fixture")).toBe("preserved");
- extensions/agentsapi/agentsapi-client.test.ts:228: queueResponse(serverError(500, { "x-should-retry": "false" }));
- extensions/agentsapi/agentsapi-client.ts:610: error.headers?.get("x-should-retry") !== "false",
- extensions/agentsapi/agentsapi-files.test.ts:120: const extra = await save("x");
- extensions/agentsapi/agentsapi-files.test.ts:131: const expected = [bytes, Buffer.from("x"), bytes.subarray(1)];
- extensions/agentsapi/agentsapi-files.test.ts:145: await fs.appendFile(full.path, "x");
- extensions/agentsapi/agentsapi-files.test.ts:147: expect(decodedFiles(oversized)).toEqual([Buffer.from("x")]);
- extensions/agentsapi/agentsapi-files.test.ts:154: const saved = await save("x");
- extensions/agentsapi/agentsapi-files.test.ts:165: const saved = await save("x");
- extensions/agentsapi/agentsapi-files.test.ts:325: const client = outputClient([artifact()], { output: Buffer.from("x") });
- extensions/amazon-bedrock/stream.runtime.retry.test.ts:27: "x-amzn-errortype": error.type,

Còn 12552 dòng trong evidence JSON.

## zalo

Thư mục: `extensions/zalo`. Manifest: channels=["zalo"], providers=[].

Không phát hiện import tĩnh từ phần giữ lại; điều này không bảo đảm build/runtime an toàn. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

Không phát hiện.

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:115: | zalo                   | [simple-icons@13.21.0](https://www.npmjs.com/package/simple-icons/v/13.21.0) | zalo.svg           |
- extensions/ACTIVITY_ICON_SOURCES.md:116: | zalouser               | [simple-icons@13.21.0](https://www.npmjs.com/package/simple-icons/v/13.21.0) | zalo.svg           |
- extensions/ICON_SOURCES.md:189: | zalo                   | [Licensed brand geometry](zalo/assets/activity.svg)                                                                                                                                                                  
- extensions/policy/src/policy-state-tool-posture.ts:221: zalo: ["botToken", "tokenFile"],
- extensions/qa-lab/src/crabline-transport.test.ts:459: await withTransport("zalo", async (transport) => {
- extensions/qa-lab/src/crabline-transport.test.ts:460: expect(transport.requiredPluginIds).toEqual(["zalo"]);
- extensions/qa-lab/src/crabline-transport.test.ts:463: zalo: {
- extensions/qa-lab/src/crabline-transport.test.ts:465: botToken: "crabline-zalo-bot-token",
- extensions/qa-lab/src/crabline-transport.test.ts:475: ZALO_BOT_TOKEN: "crabline-zalo-bot-token",
- extensions/qa-lab/src/crabline-transport.test.ts:485: expectDelivery(transport, "zalo", "group:qa-group", "qa-group");
- extensions/qa-lab/src/crabline-transport.test.ts:492: { chat_id: delivery.to, text: "assistant via fake zalo" },
- extensions/qa-lab/src/crabline-transport.test.ts:493: "qa-lab-crabline-zalo-transport-test",
- extensions/qa-lab/src/crabline-transport.test.ts:496: await expectOutbound(transport, { id: "qa-group", kind: "group" }, "assistant via fake zalo");
- package.json:414: "!dist/extensions/zalo/**",
- scripts/check-channel-agnostic-boundaries.mts:72: "zalo",
- scripts/check-channel-agnostic-boundaries.mts:106: /\b(?:discord|telegram|slack|signal|imessage|whatsapp|google\s*chat|irc|line|zalo|matrix|msteams)\b/i;
- scripts/check-webhook-auth-body-order.mts:17: bundledPluginFile("zalo", "src/monitor.webhook.ts"),
- scripts/e2e/lib/upgrade-survivor/published-driver-plugin-publication.mjs:33: const plugins = ["@openclaw/zalo", "@openclaw/voice-call"];
- scripts/lib/ci-proof-test-inventory.mts:715: "extensions/zalo/src/channel.pairing.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:716: "extensions/zalo/src/channel.startup.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:717: "extensions/zalo/src/monitor.polling-lifecycle.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:718: "extensions/zalo/src/webhook-spool.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:721: "extensions/zalouser/src/zalo-js.listener.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:722: "extensions/zalouser/src/zalo-quote-metadata.test.ts",
- scripts/lib/extension-test-plan.mts:31: import { isZaloExtensionRoot } from "../../test/vitest/vitest.extension-zalo-paths.mjs";
- scripts/lib/extension-test-plan.mts:96: "test/vitest/vitest.extension-zalo.config.ts": 0.523,
- scripts/lib/extension-test-plan.mts:140: [isZaloExtensionRoot, "test/vitest/vitest.extension-zalo.config.ts"],
- scripts/lib/official-external-channel-catalog.json:18: {"name":"@zalo-platforms/openclaw-zaloclawbot","description":"OpenClaw Zalo ClawBot channel plugin by the Zalo Platforms team.","source":"external","kind":"channel","openclaw":{"plugin":{"id":"openclaw-zaloclawbot","label":"Zalo ClawBot"},"
- scripts/lib/official-external-channel-catalog.json:30: {"name":"@openclaw/zalo","version":"2026.12.10","description":"OpenClaw Zalo channel plugin for bot and webhook chats.","source":"official","kind":"channel","openclaw":{"channel":{"id":"zalo","configuredState":{"env":{"anyOf":["ZALO_BOT_TOK
- scripts/lib/official-external-channel-seed.json:329: "name": "@zalo-platforms/openclaw-zaloclawbot",
- scripts/lib/official-external-channel-seed.json:346: "aliases": ["zaloclawbot", "zalo-clawbot"],
- scripts/lib/official-external-channel-seed.json:360: "npmSpec": "@zalo-platforms/openclaw-zaloclawbot@0.1.4",
- scripts/qa/maturity-inventory.mts:36: "zalo",
- scripts/qa/render-maturity-docs.ts:216: "regional-channels": ["feishu-qq-bot-wechat-yuanbao-zalo-zalo-personal-regional-channels"],
- scripts/test-projects.test-support.mts:323: const EXTENSION_ZALO_VITEST_CONFIG = "test/vitest/vitest.extension-zalo.config.ts";

Còn 119 dòng trong evidence JSON.

## zalouser

Thư mục: `extensions/zalouser`. Manifest: channels=["zalouser"], providers=[].

Không phát hiện import tĩnh từ phần giữ lại; điều này không bảo đảm build/runtime an toàn. Chức năng kênh/trigger này sẽ mất khi plugin được yêu cầu.

Thay đổi tối thiểu: gỡ cấu hình kích hoạt, danh mục/đóng gói và loader có đường dẫn tới plugin sau khi xác minh các text match. Không xóa SDK dùng chung chỉ dựa vào tên plugin.

### Import từ ngoài toàn bộ batch

Không phát hiện.

### Tham chiếu chuỗi từ ngoài batch

Tất cả mục sau là **text match, unverified**; có thể là tài liệu, test hoặc trùng tên. Danh sách đầy đủ trong evidence JSON.

- extensions/ACTIVITY_ICON_SOURCES.md:116: | zalouser               | [simple-icons@13.21.0](https://www.npmjs.com/package/simple-icons/v/13.21.0) | zalo.svg           |
- extensions/ICON_SOURCES.md:190: | zalouser               | [Licensed brand geometry](zalouser/assets/activity.svg)                                                                                                                                                              
- extensions/policy/src/policy-state-tool-posture.ts:222: zalouser: ["profile"],
- package.json:415: "!dist/extensions/zalouser/**",
- scripts/check-channel-agnostic-boundaries.mts:73: "zalouser",
- scripts/generate-plugin-inventory-doc.mts:215: ["zalouser", "Zalo Personal"],
- scripts/lib/ci-proof-test-inventory.mts:719: "extensions/zalouser/doctor-contract-api.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:720: "extensions/zalouser/src/ingress.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:721: "extensions/zalouser/src/zalo-js.listener.test.ts",
- scripts/lib/ci-proof-test-inventory.mts:722: "extensions/zalouser/src/zalo-quote-metadata.test.ts",
- scripts/lib/ci-test-tier-policy.mts:341: "extensions/zalouser/src/monitor.group-gating.test.ts",
- scripts/lib/official-external-channel-catalog.json:31: {"name":"@openclaw/zalouser","version":"2026.12.10","description":"OpenClaw Zalo Personal Account plugin via native zca-js integration.","source":"official","kind":"channel","openclaw":{"contracts":{"tools":["zalouser"]},"channel":{"id":"za
- scripts/lib/optional-bundled-clusters.mjs:14: "zalouser",
- scripts/lib/type-assertion-guard-scope.mjs:103: "extensions/zalouser/src/zca-client.ts",
- scripts/qa/maturity-inventory.mts:37: "zalouser",
- src/auto-reply/reply/groups.test.ts:263: Provider: "zalouser",
- src/auto-reply/reply/groups.test.ts:267: OriginatingChannel: "zalouser",
- src/auto-reply/reply/groups.test.ts:271: ...deliveredSession("zalouser", "shared", "account-a"),
- src/channels/bundled-channel-ids.generated.ts:148: channelId: "zalouser",
- src/channels/bundled-channel-registration.generated.ts:147: channelId: "zalouser",
- src/channels/message/receipt.test.ts:102: results: ["c", "d"].map((messageId) => ({ channel: "zalouser", messageId })),
- src/channels/plugins/contracts/channel-import-guardrails.test.ts:36: nextcloud-talk signal slack synology-chat telegram tlon twitch whatsapp zalo zalouser.split(
- src/channels/plugins/contracts/channel-import-guardrails.test.ts:109: vllm whatsapp twitch xai zalo zalouser.split(/\s+/u);
- src/channels/plugins/contracts/test-helpers/surface-contract-registry.ts:24: "zalouser",
- src/channels/plugins/contracts/test-helpers/surface-contract-registry.ts:42: "zalouser",
- src/channels/plugins/contracts/test-helpers/surface-contract-registry.ts:70: const directoryPresenceOnlyIds = new Set(["whatsapp", "zalouser"]);
- src/channels/plugins/setup-helpers.test.ts:109: cfg: config("zalouser", {
- src/channels/plugins/setup-helpers.test.ts:113: channelKey: "zalouser",
- src/channels/plugins/setup-helpers.test.ts:116: expect(next.channels?.zalouser).toEqual({ accounts: { work: { dmPolicy: "allowlist" } } });
- src/cli/channel-auth.test.ts:339: selection === "multiple" ? [plugin, { ...plugin, id: "zalouser" }] : [plugin],
- src/cli/channel-auth.test.ts:342: mocks.loadConfig.mockReturnValue({ channels: { whatsapp: {}, zalouser: {} } });
- src/commands/doctor/channel-capabilities.test.ts:125: it("returns hybrid group semantics for zalouser", () => {
- src/commands/doctor/channel-capabilities.test.ts:126: expectCapabilities("zalouser", ["topOnly", "hybrid", false, false]);
- src/commands/doctor/shared/empty-allowlist-scan.test.ts:87: { channelName: "zalouser", skip: true, expected: [] },
- src/commands/doctor/shared/legacy-config-migrations.runtime.tier-eval.ts:201: "zalouser",

Còn 63 dòng trong evidence JSON.
