# OpenClaw lite for Openstar

A trimmed copy of [OpenClaw](https://github.com/openclaw/openclaw) (MIT, see `LICENSE`)
made for the [Openstar kiosk](https://github.com/seemiing/qair-assistant).
Based on upstream v2026.12.10 with chat channels, most model providers, the dashboard and
the remote worker removed. This repository holds the source of release `openstar-lite-v1`;
it is not the upstream project and carries no support from the OpenClaw team.

The Openstar installer downloads the prebuilt Linux x64 build from this repository's
Releases. To build it yourself, use Node >= 24.16 and pnpm, then `pnpm install --frozen-lockfile && pnpm build`
(about 10 minutes and 5 GB of RAM).
