# @cogenta/channels

## 0.3.25

### Patch Changes

- Updated dependencies []:
  - @cogenta/agents@0.13.2

## 0.3.24

### Patch Changes

- Updated dependencies [[`684cbde`](https://github.com/cogenta-cms/cogenta/commit/684cbdefdd6afdb1d05349af8358c52a7ecc6949)]:
  - @cogenta/core@0.17.0
  - @cogenta/agents@0.13.1

## 0.3.23

### Patch Changes

- Updated dependencies [[`12bce25`](https://github.com/cogenta-cms/cogenta/commit/12bce25494679789a304947536be285f48e4bd9d), [`e9c7305`](https://github.com/cogenta-cms/cogenta/commit/e9c73055e6d239329e235ef6535755721c12b424), [`e91dd58`](https://github.com/cogenta-cms/cogenta/commit/e91dd585f940c9931edcb3bf93558587d76b2c84)]:
  - @cogenta/agents@0.13.0
  - @cogenta/core@0.16.0

## 0.3.22

### Patch Changes

- Updated dependencies [[`918ec73`](https://github.com/cogenta-cms/cogenta/commit/918ec73afb4802482ea74861524bc123c8a58696)]:
  - @cogenta/agents@0.12.0
  - @cogenta/core@0.15.0

## 0.3.21

### Patch Changes

- [#66](https://github.com/cogenta-cms/cogenta/pull/66) [`4c77f27`](https://github.com/cogenta-cms/cogenta/commit/4c77f27ca0f3f01946a840dc991754cb02be2cb2) Thanks [@georgesmomo](https://github.com/georgesmomo)! - The file email transport creates its directory with mode 0700 (and tightens an existing one) and writes each message with mode 0600, since a stored reset link or invitation is a credential.
- Updated dependencies [[`c49ac14`](https://github.com/cogenta-cms/cogenta/commit/c49ac14ff306c450e79ec7633958d59959d5066d), [`c49ac14`](https://github.com/cogenta-cms/cogenta/commit/c49ac14ff306c450e79ec7633958d59959d5066d), [`aa45232`](https://github.com/cogenta-cms/cogenta/commit/aa4523234087a1ac9a3150dfd7d674941065bb75), [`fa456a6`](https://github.com/cogenta-cms/cogenta/commit/fa456a6505b00dc64fe55a3970aa1637893d1a78), [`fa456a6`](https://github.com/cogenta-cms/cogenta/commit/fa456a6505b00dc64fe55a3970aa1637893d1a78), [`4c77f27`](https://github.com/cogenta-cms/cogenta/commit/4c77f27ca0f3f01946a840dc991754cb02be2cb2), [`4c77f27`](https://github.com/cogenta-cms/cogenta/commit/4c77f27ca0f3f01946a840dc991754cb02be2cb2), [`fa456a6`](https://github.com/cogenta-cms/cogenta/commit/fa456a6505b00dc64fe55a3970aa1637893d1a78), [`fa456a6`](https://github.com/cogenta-cms/cogenta/commit/fa456a6505b00dc64fe55a3970aa1637893d1a78), [`fa456a6`](https://github.com/cogenta-cms/cogenta/commit/fa456a6505b00dc64fe55a3970aa1637893d1a78)]:
  - @cogenta/core@0.14.4
  - @cogenta/agents@0.11.4

## 0.3.20

### Patch Changes

- Updated dependencies [[`888ad6c`](https://github.com/cogenta-cms/cogenta/commit/888ad6cb175db45f122b31b06257857ee870ea10), [`46609d7`](https://github.com/cogenta-cms/cogenta/commit/46609d7bd77f08332a8c8e04f9ff0caafcfca290), [`888ad6c`](https://github.com/cogenta-cms/cogenta/commit/888ad6cb175db45f122b31b06257857ee870ea10)]:
  - @cogenta/core@0.14.3
  - @cogenta/agents@0.11.3

## 0.3.19

### Patch Changes

- Updated dependencies [[`8be2bbd`](https://github.com/cogenta-cms/cogenta/commit/8be2bbde2b335367f1dba1b35dbd640447d30214)]:
  - @cogenta/core@0.14.2
  - @cogenta/agents@0.11.2

## 0.3.18

### Patch Changes

- Updated dependencies [[`8b366d5`](https://github.com/cogenta-cms/cogenta/commit/8b366d5ef7aaab8051a3c827616c432d58541ac7), [`5c2f75a`](https://github.com/cogenta-cms/cogenta/commit/5c2f75a43d934265a4a8d98a1667ef90f75ac668), [`8b366d5`](https://github.com/cogenta-cms/cogenta/commit/8b366d5ef7aaab8051a3c827616c432d58541ac7), [`8b366d5`](https://github.com/cogenta-cms/cogenta/commit/8b366d5ef7aaab8051a3c827616c432d58541ac7), [`8b366d5`](https://github.com/cogenta-cms/cogenta/commit/8b366d5ef7aaab8051a3c827616c432d58541ac7), [`5c2f75a`](https://github.com/cogenta-cms/cogenta/commit/5c2f75a43d934265a4a8d98a1667ef90f75ac668), [`8b366d5`](https://github.com/cogenta-cms/cogenta/commit/8b366d5ef7aaab8051a3c827616c432d58541ac7)]:
  - @cogenta/core@0.14.1
  - @cogenta/agents@0.11.1

## 0.3.17

### Patch Changes

- [#38](https://github.com/cogenta-cms/cogenta/pull/38) [`13a727f`](https://github.com/cogenta-cms/cogenta/commit/13a727f14bd2828b9c908cecbee056831c7861db) Thanks [@georgesmomo](https://github.com/georgesmomo)! - A site on MySQL 8 starts again. The channel-preferences table had a column named `grouping`, a reserved word in MySQL 8, so `cogenta serve` refused to start on it; the column is now quoted. The installer's closing summary no longer calls skin generation and agents unavailable: it says where to turn them on in the admin.

## 0.3.16

### Patch Changes

- [#29](https://github.com/cogenta-cms/cogenta/pull/29) [`d1231ec`](https://github.com/cogenta-cms/cogenta/commit/d1231ecea97b3b472a78bef07931e32fedcde900) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Security review of 2026-10-21 — every finding fixed, each with a test that failed before the fix.
  
  - **Theme sandbox ran untrusted code in the server** (critical). Validating a sandbox write imported the file into the `cogenta serve` process, so a theme ZIP or a file written by the theme agent ran with the server's environment and database. Sandbox modules are now imported, previewed and checked only in a child process under Node's permission model (`--permission`, the sandbox and installed packages readable, empty environment): `@cogenta/plugins` gains `runIsolatedModule({ readPaths })`, `inspectIsolatedModule` and `moduleReadPaths`. A deploy also refuses sources using `process`, `globalThis`, dynamic `import()` and similar, and the admin says plainly that a deployed theme runs with the site's rights.
  - **Plugin sandbox escape**: a refused SDK call rejected with an error of the host realm, whose `constructor` reached the real `process` (and with it unrestricted `fetch`). Errors now cross as strings.
  - **Stored XSS through `javascript:` links**: contract B accepted `javascript:`, `vbscript:` and `data:` in call-to-action targets, rich-text links, `url`-format fields and logo links. They are refused on write (`isScriptUrl`, `@cogenta/blocks`) and neutralised on output for every theme and plugin tree (`safeUrlAttribute` in `@cogenta/theme-kit`'s `serialize`). The admin's theme previews are iframes with scripting disabled (`sandbox`).
  - **Sign-in brute force**: the attempt is now reserved before the password is checked (`RateLimiter.reserve`), closing a race that allowed ~1,000 guesses per window; failures are counted per account and address, the account alone only at ten times the threshold (no lockout of an owner by a stranger); an unknown address costs the same password check; the reset mail is sent without making the answer wait. Changing one's password signs out every other session.
  - **Open redirects**: `/_cogenta/unlock`'s `next`, prefix redirect rules (`/blog/*` → `/` asked for `/blog//evil.example`) and redirect rows (also written by the Site Monitor agent) can no longer point off-site.
  - **Denial of service**: about 70 regular expressions that backtracked quadratically (a URL of 16,000 slashes held the event loop for a second; a hostile e-mail in a public form or comment, longer) are rewritten in linear form; anonymous request bodies are capped at 1 MiB (a public form's file upload keeps its own ceiling); a PDF's total decompression is bounded; a password-protected page also has a per-page attempt ceiling.
  - **AI**: tool results reach the model as escaped DATA blocks (R8); a delegated agent never gets more autonomy than its delegator (`stricterAutonomy`); private and password-protected entries are no longer indexed for the assistant's chat; moving a provider's endpoint requires its API key again (`PROVIDER_KEY_REQUIRED`, a new error code), so a stolen session cannot send the saved key elsewhere; changes to agents, providers, skills, prompts and MCP connections are recorded in the audit log; a disabled account loses its rights on linked chat channels at once; linking and approval codes are drawn without modulo bias.
  - **Import**: a WordPress media download checks every redirect hop as a public address and stores the file under the type its bytes deserve.
- Updated dependencies [[`d1231ec`](https://github.com/cogenta-cms/cogenta/commit/d1231ecea97b3b472a78bef07931e32fedcde900), [`96b7dd8`](https://github.com/cogenta-cms/cogenta/commit/96b7dd84544b24b938ef812e3ee5bf892770241e), [`96b7dd8`](https://github.com/cogenta-cms/cogenta/commit/96b7dd84544b24b938ef812e3ee5bf892770241e), [`d1231ec`](https://github.com/cogenta-cms/cogenta/commit/d1231ecea97b3b472a78bef07931e32fedcde900)]:
  - @cogenta/agents@0.11.0
  - @cogenta/core@0.14.0

## 0.3.15

### Patch Changes

- Updated dependencies [[`dcf76f4`](https://github.com/cogenta-cms/cogenta/commit/dcf76f4ef93be5bae52196a5a610df4f0a36dfba), [`c082c31`](https://github.com/cogenta-cms/cogenta/commit/c082c31a106cd1c8ea3d4d7a7c7600a7e4d61aab), [`ab0bf4f`](https://github.com/cogenta-cms/cogenta/commit/ab0bf4fe4d79d668e857ecc13cc882a80179e10b), [`ab0bf4f`](https://github.com/cogenta-cms/cogenta/commit/ab0bf4fe4d79d668e857ecc13cc882a80179e10b), [`c082c31`](https://github.com/cogenta-cms/cogenta/commit/c082c31a106cd1c8ea3d4d7a7c7600a7e4d61aab), [`7a901c4`](https://github.com/cogenta-cms/cogenta/commit/7a901c417fc818604581927a6bff065ead265df2), [`c082c31`](https://github.com/cogenta-cms/cogenta/commit/c082c31a106cd1c8ea3d4d7a7c7600a7e4d61aab), [`c082c31`](https://github.com/cogenta-cms/cogenta/commit/c082c31a106cd1c8ea3d4d7a7c7600a7e4d61aab)]:
  - @cogenta/core@0.13.0
  - @cogenta/agents@0.10.0

## 0.3.14

### Patch Changes

- Updated dependencies [`8bd7c89`, `8bd7c89`]:
  - @cogenta/agents@0.9.0

## 0.3.13

### Patch Changes

- Updated dependencies [`4747d81`, `2a34b50`]:
  - @cogenta/core@0.12.0
  - @cogenta/agents@0.8.6

## 0.3.12

### Patch Changes

- Updated dependencies []:
  - @cogenta/agents@0.8.5

## 0.3.11

### Patch Changes

- Updated dependencies []:
  - @cogenta/agents@0.8.4

## 0.3.10

### Patch Changes

- Updated dependencies []:
  - @cogenta/agents@0.8.3

## 0.3.9

### Patch Changes

- Updated dependencies []:
  - @cogenta/agents@0.8.2

## 0.3.8

### Patch Changes

- Updated dependencies []:
  - @cogenta/agents@0.8.1

## 0.3.7

### Patch Changes

- Updated dependencies [`f10fe19`, `614f545`]:
  - @cogenta/agents@0.8.0
  - @cogenta/core@0.11.0

## 0.3.6

### Patch Changes

- Updated dependencies [[`050485d`](https://github.com/cogenta-cms/cogenta/commit/050485d05079937ec90afc4e9e3d28c7ff1d0c63), `166b71e`, [`bea9ead`](https://github.com/cogenta-cms/cogenta/commit/bea9eadcae2d5d49e3272eeb2437d135ee012c37), [`7944c60`](https://github.com/cogenta-cms/cogenta/commit/7944c609bcc66874b14ab8d4eb950ec337585de0), `8153b2d`]:
  - @cogenta/agents@0.7.1
  - @cogenta/core@0.10.0

## 0.3.5

### Patch Changes

- Updated dependencies [[`b305d67`](https://github.com/cogenta-cms/cogenta/commit/b305d672ca44858646f3929d08bf37a66bd47a3d), [`8f0e946`](https://github.com/cogenta-cms/cogenta/commit/8f0e946573b8d8b31c89c956bb75d9a1eb6061a2), [`a07af67`](https://github.com/cogenta-cms/cogenta/commit/a07af679fbf5bede790acf95c430f8e23a66bb81), [`8aa73b8`](https://github.com/cogenta-cms/cogenta/commit/8aa73b8f6aea971e23ad72a744ccb5a251d59ac9), [`0e346da`](https://github.com/cogenta-cms/cogenta/commit/0e346da6204f91c0efa47066667e127c76c4ecde), [`489ad82`](https://github.com/cogenta-cms/cogenta/commit/489ad82ec4703bb362638b7930d485ffd47316f0), [`d222023`](https://github.com/cogenta-cms/cogenta/commit/d222023000e4933c5c8cefe21bb1c64fafd34b67)]:
  - @cogenta/agents@0.7.0
  - @cogenta/core@0.9.0

## 0.3.4

### Patch Changes

- Updated dependencies [`c9dffa4`, [`10db071`](https://github.com/cogenta-cms/cogenta/commit/10db07162f24b56d750770480ebb2b5e2868773a), [`b0c8677`](https://github.com/cogenta-cms/cogenta/commit/b0c86775f2fe8d68bce3a5b248803911b57ed71f), `c9dffa4`, [`858aec8`](https://github.com/cogenta-cms/cogenta/commit/858aec8a332fe434975e34b6f9b2a1ec173b65cd)]:
  - @cogenta/agents@0.6.0
  - @cogenta/core@0.8.0

## 0.3.3

### Patch Changes

- Updated dependencies [[`c5723d4`](https://github.com/cogenta-cms/cogenta/commit/c5723d428ae3616e9da442b2321c4f5e1480b8c4)]:
  - @cogenta/agents@0.5.1

## 0.3.2

### Patch Changes

- Updated dependencies [[`13a7989`](https://github.com/cogenta-cms/cogenta/commit/13a79891c3e0c64137ac74e838c4a30fc03e9f7f), [`89e7579`](https://github.com/cogenta-cms/cogenta/commit/89e7579129712a5978ff57b884151731f5c340ea)]:
  - @cogenta/agents@0.5.0
  - @cogenta/core@0.7.0

## 0.3.1

### Patch Changes

- Updated dependencies [[`b85ce4e`](https://github.com/cogenta-cms/cogenta/commit/b85ce4edad72ff065cd63c852a9f42aeefc5ab9a), [`9da8702`](https://github.com/cogenta-cms/cogenta/commit/9da8702147864416ea2c27f47dd534444999d9da), [`0c42a6e`](https://github.com/cogenta-cms/cogenta/commit/0c42a6e1459d03f16c281befb36889c3ecac8e7c), [`bde02b5`](https://github.com/cogenta-cms/cogenta/commit/bde02b518f98a8d4cbc58544ea809c658b8dee7b), [`06c6177`](https://github.com/cogenta-cms/cogenta/commit/06c61776844c6d2e2bf5bfca7a1425e32c7d2ed6), [`e421dde`](https://github.com/cogenta-cms/cogenta/commit/e421dde6162a8a8e81f5c4b95ef99efd6af69128), [`76c000f`](https://github.com/cogenta-cms/cogenta/commit/76c000f12a5200d0664cc904bf52b90343da0768), [`df06c56`](https://github.com/cogenta-cms/cogenta/commit/df06c56cf17b17fe7a636e03e712698d895e5db4)]:
  - @cogenta/core@0.6.0
  - @cogenta/agents@0.4.0

## 0.3.0

### Minor Changes

- af57fa2: L22 task 2: the inbound side of `@cogenta/channels` (L6) is wired for real. Until now, `@cogenta/channels`' identity-linking protocol, command router, and Telegram/Slack/Discord adapters were built and tested but never connected to anything — only outbound notice delivery was live.
  
  `@cogenta/channels` gains a plug-in point `createCommandRouter`'s own header comment named as explicitly out of scope for L6: `CommandRouterOptions.chat`. A message that matches no *registered* command name now falls through to this optional handler instead of `{kind: 'unrecognized'}` — same `authorizeInboundCommand` gate as a named command, evaluated against `chat.requiredRoles`. `createAgentChatBridge` builds the handler itself: it resolves an optional `"@Agent Name: message"` mention (falling back to a configured default agent, with a warning, on an unknown name), calls a structural `AgentRunnerLike.run(name, instruction, trigger?)` — deliberately the same three-argument shape `@cogenta/api`'s `agents-router.ts` already declares, not `@cogenta/agents`' raw options-object `AgentRunner['run']` — and replies with the result, truncated and flattened to fit the existing `NotificationChannelMessage` budget (`REPORT_SCREEN_BUDGET_CHARS`) rather than stretching an ill-fitting type. The one rule this whole module exists to keep: a linked channel identity is authorized against the *Cogenta account's own* roles before the runner is ever called, and defaults to requiring `admin` — the same role `POST /api/agents/:name/run` itself requires, so a channel can never grant more access than the linked account's own standing already would over HTTP (R4). Zero changes to any provider adapter (`telegram`/`slack`/`discord` `inbound.ts`) were needed — all three already call `router.route()` uniformly for every linked-identity message.
  
  `@cogenta/cli` gains a new, separate command: `cogenta channels`. Telegram long-polling is safe per replica only with exactly one dedicated process; Slack Socket Mode and Discord Gateway are each inherently a single persistent connection. None of the three ever start inside `cogenta serve` — this command is a standalone, optional, single-instance process (built the same way `cogenta mcp` is: a second independent entry point onto the same database and the same `.cogenta/agents-runtime` agent declarations, never a second copy of either) whose only job is connecting configured channels and routing authorized chat messages to a real agent run. Bot credentials are read from the environment only (`COGENTA_CHANNELS_TELEGRAM_BOT_TOKEN`, `COGENTA_CHANNELS_SLACK_BOT_TOKEN`/`COGENTA_CHANNELS_SLACK_APP_TOKEN`, `COGENTA_CHANNELS_DISCORD_BOT_TOKEN`) and never written to `cogenta.config.mjs` (R7); a provider with no token configured is simply not started (R1). `buildAgentRuntime`'s options gain an injectable `approvalQueue` (defaulting to a fresh in-memory one, unchanged behaviour for every existing caller), and `AgentRuntimeAssembly` now exposes the live instance it actually uses — every side-effecting core tool (`content.write_draft` included) is `reversible: false`, so `with-autonomy.ts`'s `forcedApproval` always routes it through this queue regardless of autonomy level; exposing it is what let this lot's own end-to-end test (`packages/cli/test/channels-chat.test.ts`) prove a chat message drives the *correct* contract-C tool through to a real approved, created entry, rather than only proving a tool was proposed.
  
  The admin (`@cogenta/admin`, private, no changeset) gains a "Canaux" screen in the IA section (any signed-in role, since linking is personal and used for notices too) — reusing the exact `/api/notices/channels/*` linking endpoints fiche 38 already exposed, no new linking mechanism — and extends the existing "MCP" screen with a "Chat API" key purpose: generates an `admin`-scoped API key (the same mechanism `/api/api-keys` already provides) and documents the `POST /api/agents/:name/run` request/response format, the same single-call-per-turn shape the admin's own new floating chat widget (bottom-right, on every authenticated screen) uses via the existing `runAgent` client function — no second streaming protocol.
  
  `@cogenta/core` gains one `ErrorCode`: `CHANNEL_PROVIDER_NOT_CONFIGURED`, thrown by `cogenta channels` when a provider's required environment variables are absent (caught internally and logged as "skipped", never surfaced as a failure — R1).
  
  Left honestly open: the approval queue `cogenta channels` (and any future admin approvals screen) would decide a pending write against has no REST surface yet — a real, pre-existing gap this lot's own test works around directly rather than papering over, not something to fix here.

### Patch Changes

- 46572ba: Add the admin notification center (fiche 38): a bell with an unread count, filterable
  by severity/period, bulk mark-as-read; new notice sources (plugin auto-disabled,
  scheduled publication failed); channel-bridged notices reusing `@cogenta/channels`'
  existing message formats, grouping and identity-linking (no second mechanism); and a
  per-severity channel routing settings screen.
  
  `@cogenta/schema` gains `scheduled-publish-failures` store used by the new notice
  source. `@cogenta/api` gains a real `@cogenta/channels` dependency, new notice-router
  routes for channel settings and notice history, and a `plugin-disabled`/
  `scheduled-publish-failed` notice source pair. `@cogenta/plugins` exposes disabled-state
  data the new notice source reads. `@cogenta/channels`' preference types gain the field
  the settings screen needs.
- Updated dependencies [154a751]
- Updated dependencies [5c5ffbd]
- Updated dependencies [08e394b]
- Updated dependencies [d0a3250]
- Updated dependencies [0e88f30]
- Updated dependencies [750a10b]
- Updated dependencies [08e394b]
- Updated dependencies [edd0787]
- Updated dependencies [c489fde]
- Updated dependencies [54ca689]
- Updated dependencies [23299e9]
- Updated dependencies [0692713]
- Updated dependencies [36744d3]
- Updated dependencies [af57fa2]
- Updated dependencies [322d1a3]
- Updated dependencies [0ca8a79]
- Updated dependencies [c392e24]
- Updated dependencies [562c9c1]
- Updated dependencies [edf5623]
- Updated dependencies [db307e0]
- Updated dependencies [49815b9]
- Updated dependencies [122da7a]
- Updated dependencies [2fb2101]
- Updated dependencies [0e90b32]
- Updated dependencies [d0bfa1d]
- Updated dependencies [95acedf]
- Updated dependencies [6e5df34]
- Updated dependencies [bebbab8]
- Updated dependencies [a8199ea]
- Updated dependencies [16f63f6]
- Updated dependencies [1dd9e6f]
- Updated dependencies [656163e]
- Updated dependencies [4513a71]
- Updated dependencies [bdcb563]
- Updated dependencies [3cbd6d7]
- Updated dependencies [249eb6f]
- Updated dependencies [4d3f3c7]
- Updated dependencies [cb62917]
- Updated dependencies [5e43b20]
- Updated dependencies [b8d307a]
- Updated dependencies [54409f3]
- Updated dependencies [2285720]
- Updated dependencies [9b1dae8]
- Updated dependencies [8a8d873]
- Updated dependencies [3075941]
- Updated dependencies [e01efae]
- Updated dependencies [5de237f]
- Updated dependencies [2c1af5d]
- Updated dependencies [745ebd8]
- Updated dependencies [960757d]
- Updated dependencies [835d736]
- Updated dependencies [cf005d4]
- Updated dependencies [07c0f0a]
  - @cogenta/core@0.5.0
  - @cogenta/agents@0.3.0

## 0.2.1

### Patch Changes

- Updated dependencies [[`d72b40f`](https://github.com/cogenta-cms/cogenta/commit/d72b40f64ab5b98985a22d9daae34796a4638f45), [`4eda357`](https://github.com/cogenta-cms/cogenta/commit/4eda35754f55484e12028707e4f54aaaccc188d2), [`206b4cd`](https://github.com/cogenta-cms/cogenta/commit/206b4cd12df7d3a2a5831029b5f0ef726e7fd84d), [`03d1327`](https://github.com/cogenta-cms/cogenta/commit/03d13277224c5abd011d15e19c8f9ec67ef40c27), [`174b521`](https://github.com/cogenta-cms/cogenta/commit/174b521e9bca3b783e06ac8aa3dff6e0ded58aa5), [`b37e51c`](https://github.com/cogenta-cms/cogenta/commit/b37e51cea79fc8d3070d5c741a8415192985d9ff)]:
  - @cogenta/core@0.4.0
  - @cogenta/agents@0.2.1

## 0.2.0

### Minor Changes

- [`755201d`](https://github.com/cogenta-cms/cogenta/commit/755201d55fd8c04ba2794a03797696769b59f6cc) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Send a real signed webhook when content is published (L14 task 1)
  
  The signed outbound webhook channel has existed since L6 and nothing ever
  called it. It is now connected to the content lifecycle.
  
  - `@cogenta/channels` gains `createWebhookEventSender`, which POSTs a
    structured `{ event, occurredAt, data }` envelope to every configured
    endpoint. It reuses `signOutgoingWebhook` and the existing
    `X-Cogenta-Timestamp` / `X-Cogenta-Signature` headers **verbatim**, so a
    receiver verifies an event with `verifyIncomingWebhook` exactly as it
    verifies a message — there is no second signing path. It never throws: a
    failed delivery comes back as a result to log, so an editor's publish is
    never lost to somebody else's downtime.
  - `@cogenta/schema` gains `withLifecycleEvents`, a `ContentStore` decorator in
    the same shape as `withSearchIndexing`. It emits `content.publish` (from
    `publish()`, and from `create()` with a published status),
    `content.unpublish` and `content.delete`, each carrying the entry's
    identity, status, timestamps and its real route path from `buildPath`.
    Draft edits emit nothing. The event body never carries the content itself.
  - `@cogenta/core` gains a `webhooks.endpoints` config section. The signing
    secret is environment-only (`COGENTA_WEBHOOK_SECRET`, rule R7); endpoints
    configured without it disable delivery with a startup warning rather than
    falling back to unsigned requests.
  - `cogenta serve` wires the two together, outermost of all store decorators so
    an event only describes a write that really landed.
  
  Proven end to end by a suite that publishes over real HTTP and verifies the
  signature on the bytes a real `node:http` receiver got off the socket.

### Patch Changes

- Updated dependencies [[`552645e`](https://github.com/cogenta-cms/cogenta/commit/552645e039b8c8c4f5340d065ea2f4a552950815), [`8b561d1`](https://github.com/cogenta-cms/cogenta/commit/8b561d1ba735eb2b42c27725f67faf64e53866e5), [`182ef48`](https://github.com/cogenta-cms/cogenta/commit/182ef48d97e2757e7b1404dc407327f53ed377dd), [`6ad0f3a`](https://github.com/cogenta-cms/cogenta/commit/6ad0f3a495176169fe95f4955dfef30a6af376fd), [`755201d`](https://github.com/cogenta-cms/cogenta/commit/755201d55fd8c04ba2794a03797696769b59f6cc), [`551a06c`](https://github.com/cogenta-cms/cogenta/commit/551a06c2e58bb4119618e5502dfcae4bb024b7d4), [`809baee`](https://github.com/cogenta-cms/cogenta/commit/809baee0b47e48aea06235a97c0da29c7ba4b06c), [`87bae8d`](https://github.com/cogenta-cms/cogenta/commit/87bae8dd4cc08261f3d5ba83947fa2ad77b0b826), [`ca71b3b`](https://github.com/cogenta-cms/cogenta/commit/ca71b3bbd5d5d7371923d0521444fc94a525de06), [`a332e41`](https://github.com/cogenta-cms/cogenta/commit/a332e416bfe08a226756451624b6344e7c6b7516), [`1f1e8b2`](https://github.com/cogenta-cms/cogenta/commit/1f1e8b24385750995bb2af90a8d94478d44bdcdc), [`ade7b38`](https://github.com/cogenta-cms/cogenta/commit/ade7b3807fd273e56bcbe7499eb83374a592d35f)]:
  - @cogenta/core@0.3.0
  - @cogenta/agents@0.2.0

## 0.1.2

### Patch Changes

- Updated dependencies [[`fd0a52e`](https://github.com/cogenta-cms/cogenta/commit/fd0a52e155d802b102ac9012b3ed2d650b271c3f), [`4c95475`](https://github.com/cogenta-cms/cogenta/commit/4c9547543ec9a4464d8c9a05d1967dd15b7953aa)]:
  - @cogenta/core@0.2.0
  - @cogenta/agents@0.1.2

## 0.1.0

### Minor Changes

- [`6f0b7bd`](https://github.com/cogenta-cms/cogenta/commit/6f0b7bdd457ba8d81e0aa18d0bde9b583bf810af) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Add `@cogenta/channels` (L6 task 1): the `ChannelAdapter` interface and
  `createChannelRegistry`, the foundation for the L6 lot ("Canaux" —
  Telegram, Slack, Discord, email, webhooks).
  
  A message is described abstractly — `AlertChannelMessage`,
  `ReportChannelMessage`, `NotificationChannelMessage` — matching the lot's
  three fixed formats exactly, so no business code ever writes
  platform-specific Markdown. `ChannelIdentity.linkedUserId` is `string |
  null`, representing an unlinked channel identity as a first-class state:
  the lot's central security rule ("une commande entrante s'exécute avec les
  permissions de l'humain identifié, jamais avec celles de l'agent")
  requires that state to exist even before a later task enforces it.
  `InboundCommand` always carries the `ChannelIdentity` it came from, so a
  command cannot be routed without knowing who — if anyone — sent it.
  
  `createChannelRegistry` mirrors `@cogenta/agents`'s `createProviderRegistry`:
  a site with zero channels configured works fine (R2's spirit), `get()` on
  an unconfigured name throws a typed `CogentaError` rather than returning
  `undefined`.
  
  Two new `@cogenta/core` error codes: `CHANNEL_UNKNOWN`, `CHANNEL_DUPLICATE`.

- [`ec28342`](https://github.com/cogenta-cms/cogenta/commit/ec2834226f36cbf8d54e4be8854ea05ae0e1feae) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Add the channel-actionable approval queue (L6 task 5) — "Un agent en
  niveau `execute_with_approval` produit une entrée dans la file
  d'approbation. Le canal reçoit un message [...] deux actions : approuver,
  refuser."
  
  Builds a channel-facing layer on top of `@cogenta/channels`'s new
  dependency on `@cogenta/agents`' real `ApprovalQueue`
  (`createMemoryApprovalQueue`) rather than a new approval concept:
  `dispatchApproval` renders an `ApprovalRequest` as an `AlertChannelMessage`
  with two one-time tokens (12 Crockford-alphabet characters, 60 bits of
  entropy, 20-minute TTL — longer than the linking code's, since approving a
  real action deserves more time than typing a code just seen), and
  `createApprovalCommands` registers `/approve`/`/deny` on a
  `CommandRouter` that redeems them.
  
  A button press routes through the exact same `CommandRouter.route()` and
  `authorizeInboundCommand` security gate a typed command does — no second
  authorization path. Per-token `requiredRole` (not per-command, since
  different tools need different permissions) is checked before deciding.
  `ApprovalTokenStore.peek`/`markDecided` are first-write-wins and return a
  real discriminated outcome (`ready`/`already_decided`/`expired`/`invalid`)
  rather than throwing — "Une entrée déjà traitée rend le bouton inopérant,
  avec message clair — pas d'erreur brute." Every decision is journalled via
  the real `AuditLogLike.record`, naming the channel of origin in `diff`.
  
  A signed-link primitive (`buildSignedApprovalLink`/
  `verifyApprovalLinkSignature`, HMAC-SHA256 with constant-time comparison,
  mirroring `StorageDriver`'s `signedUrl`) is included for buttonless
  channels — "Sur un canal sans boutons (email, webhook), l'action est un
  lien signé à usage unique" — tested in isolation; no buttonless adapter
  exists yet to consume it (email/webhook are later lot tasks).
  
  Full agent → queue → channel → action → audit cycle proven by a real
  integration test, plus the lot's two explicit acceptance criteria: a
  reused token is refused without re-deciding, an expired token is refused
  with a clear message, not a raw error.

- [`f870177`](https://github.com/cogenta-cms/cogenta/commit/f8701772440a4b3a7d0726b0836b94b7c1b57344) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Adds a complete Discord channel adapter (L6 task 10): outbound messages
  rendered as real embeds with button components, inbound message/interaction
  handling routed through the existing identity-linking and human-permission
  authorization gate (never a parallel path), a real Gateway WebSocket client
  with deterministic heartbeat scheduling, and 429 rate-limit handling using
  Discord's actual `retry_after` value. One new `@cogenta/core` error code:
  `CHANNEL_DISCORD_API_ERROR`.

- [`fd5ada9`](https://github.com/cogenta-cms/cogenta/commit/fd5ada927327946603a05349c2f87686ef8f003c) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Add the email channel adapter (L6 task 8) — outbound-only (the lot's task
  list names this adapter without "commandes entrantes", unlike Telegram's
  task 4), buttonless: an `Alert`'s two actions render as HMAC-signed,
  single-use links (`## Approbations depuis le canal`'s explicit guidance for
  channels without buttons) reusing L6 task 5's real signing primitive rather
  than a new one.
  
  R1-compliant `EmailTransport` interface with one real, tested,
  no-external-service implementation (`createFileEmailTransport`, writes each
  message to disk) — a real SMTP/HTTP-API transport is a deliberate,
  documented follow-up, not built in this pass; raw SMTP is a materially
  larger undertaking than Telegram's plain-HTTP Bot API and was judged
  disproportionate to this task's scope.
  
  Two new `@cogenta/core` error codes: `CHANNEL_EMAIL_TRANSPORT_ERROR`,
  `CHANNEL_EMAIL_INBOUND_UNSUPPORTED`.

- [`22bb5b2`](https://github.com/cogenta-cms/cogenta/commit/22bb5b2903b35c79d80a7df0bb99bead1533ba55) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Add `@cogenta/channels`'s identity-linking mechanism (L6 task 2): a
  one-time code generated on the admin side, verified from a channel, tying
  a channel-side identity (`channelName`/`channelUserId`) to a real Cogenta
  user — the piece "## La règle de sécurité centrale" (`docs/lots/L6-canaux.md`)
  depends on.
  
  `createChannelLinkStore(db, now?)` — `generateCode`, `verifyCode`,
  `resolveIdentity`, `revoke`, `listLinkedChannels`, all real, persisted
  (SQLite/Postgres/MySQL via `ensureChannelTables`, following
  `@cogenta/auth`'s `ensureAuthTables` pattern — no separate migration file).
  
  Codes are 8 characters from a 32-symbol unambiguous alphabet (Crockford-style,
  `0`/`O`/`1`/`I`/`L` removed), 40 bits of entropy, single-use, a short
  default TTL (10 minutes, "valable quelques minutes" per the lot doc) —
  judged against brute-forcing one code within its TTL window, not against
  long-term-secret standards (session tokens remain 256 bits). Stored hashed,
  never plain, like a session token.
  
  `verifyCode` rejects every failure kind — nonexistent, expired,
  already-used, wrong channel — with the same uniform `CHANNEL_LINK_CODE_INVALID`
  error, so a caller cannot accidentally build a channel-facing reply that
  leaks which reason applied (an enumeration oracle against unlinked
  identities).
  
  One new `@cogenta/core` error code: `CHANNEL_LINK_CODE_INVALID`.

- [`50d3b40`](https://github.com/cogenta-cms/cogenta/commit/50d3b4041fb5392502711c2bf20f4ec92d2ce76d) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Add `@cogenta/channels`'s inbound command routing (L6 task 3) — the
  payoff for tasks 1 and 2: "## La règle de sécurité centrale"
  (`docs/lots/L6-canaux.md`), **"Une commande entrante s'exécute avec les
  permissions de l'humain identifié, jamais avec celles de l'agent."**
  
  `authorizeInboundCommand(identity, requiredRoles, getUserRoles)` — the
  single security gate every inbound command passes through. An unlinked
  identity (`linkedUserId: null`) is refused with `shouldReply: false`,
  matching "Une identité de canal non liée à un compte est ignorée, sans
  réponse — répondre confirmerait l'existence du bot à un inconnu": a
  consuming adapter that just checks the flag gets that property for free.
  A linked-but-unauthorized user is refused with `shouldReply: true`
  (they're a known person and may be told so). An authorized result always
  carries the identity's real, verified `linkedUserId` — never anything
  read off the inbound payload itself.
  
  `createCommandRouter({getUserRoles})` — parses `/name args`, looks up a
  registered handler, and routes through `authorizeInboundCommand` before
  ever invoking it. The unlinked check happens before even checking whether
  the command is recognized, so an unlinked stranger gets silence for
  *any* input, not just for commands that exist — an "unknown command"
  reply would itself leak the bot's existence.
  
  `requiredRoles` reuses contract A's own open role-name-array convention
  (`CollectionDefinition.permissions`, `@cogenta/api`'s `PermissionLayer`)
  rather than a parallel permission-string system.
  
  One new `@cogenta/core` error code: `CHANNEL_COMMAND_DUPLICATE`.

- [`27e32b5`](https://github.com/cogenta-cms/cogenta/commit/27e32b52ed11e97969e2b319b2e74345bbc1f213) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Add real constructors for the lot's three fixed message levels (L6 task 6)
  — `buildAlert`/`buildReport`/`buildNotification` (`src/formats/`) — that
  validate the exact rules `## Formats de message` states in prose: an alert
  requires a title/context/expected-action and a real admin URL; a report
  requires at least one key figure and refuses to exceed an abstract
  480-character screen budget unless a `moreUrl` fallback is given; a
  notification must be a real, non-empty single line. `approvals/message.ts`
  now builds its alert through `buildAlert` instead of a hand-assembled
  literal, so it gets the same validation for free.
  
  Also hardens the Telegram adapter's report rendering with a real,
  last-resort truncation at Telegram's actual 4096-character `sendMessage`
  limit — the `moreUrl` footer is never the part that gets cut, since it's
  the reader's only way to the full detail.
  
  New `@cogenta/core` error code: `CHANNEL_MESSAGE_INVALID`.

- [`962073f`](https://github.com/cogenta-cms/cogenta/commit/962073f3aa5e56e68869c7d14a4b2937e506cfbd) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Add `@cogenta/channels`'s notification preferences and grouping (L6 task
  7) — per `(userId, channelName)`: opted-in event types, minimum severity,
  quiet hours, and a grouping mode (`immediate | hourly | daily`).
  
  A `NotificationDispatcher.notify()` filters against these preferences and
  either sends immediately or queues the notification; `flushDue()`
  collapses every due group into a single message (a `Report` via
  `buildReport` for more than one queued item, a `Notification` for
  exactly one) — this is what turns fifteen dependency-scan findings into
  one grouped message instead of fifteen separate ones
  ("## Préférences", `docs/lots/L6-canaux.md`).
  
  Quiet hours defer a non-critical notification until the window ends
  rather than dropping it; a `critical`-severity notification always
  bypasses quiet hours. Preferences persist via a new `cogenta_channel_preferences`
  table (`ensurePreferenceTables`), following the same `create table if
  not exists` pattern as `ensureChannelTables`.
  
  One new `@cogenta/core` error code: `CHANNEL_PREFERENCES_INVALID`.

- [`59aced9`](https://github.com/cogenta-cms/cogenta/commit/59aced90e97d3aa2a98ab5e7aa067f50e2ceb611) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Add the Slack channel adapter (L6 task 9) — the second real
  `ChannelAdapter`, wired to the same identity linking and inbound command
  routing Telegram (task 4) already proved.
  
  Zero-dependency: a small hand-typed client (`createSlackClient`) calls
  Slack's plain HTTPS/JSON Web API directly via `fetch`, same reasoning as
  the Telegram client. Socket Mode, not the Events API webhook — Slack's own
  real, officially-supported answer to "no public HTTPS endpoint," same
  reasoning as Telegram's long-polling choice (no plane of this project is
  deployed publicly yet). `createSlackSocketClient` opens a WebSocket via
  `apps.connections.open`, using Node's built-in `WebSocket` global (stable
  since this project's Node 22 minimum) — no new dependency needed for the
  transport either. A `disconnect` envelope triggers exactly one
  reconnect, mirroring Telegram's continuous poll loop.
  
  Rate limiting: Slack signals a 429 via an HTTP `Retry-After` header
  (unlike Telegram's JSON `retry_after` field) — read correctly and
  retried with the real value, never a guessed backoff.
  
  Message rendering (`renderSlackMessage`) turns the abstract
  `ChannelMessage` into Slack Block Kit blocks, entirely inside this
  adapter. A button's `action_id`/`value` is literally the command text it
  routes as — a Block Kit button press (`block_actions`) goes through the
  exact same `CommandRouter.route()` a typed message does, never a second,
  parallel authorization path. An unlinked identity's message is tried
  once as a linking code, exactly like Telegram; every other case stays
  silent.
  
  Capabilities declared honestly: `threads`/`attachments` are `false` —
  not built this pass, deferred rather than half-implemented.
  
  One new `@cogenta/core` error code: `CHANNEL_SLACK_API_ERROR`.

- [`b26dd9f`](https://github.com/cogenta-cms/cogenta/commit/b26dd9f636095b126ceb78e69bda50f7f5f8cb52) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Add the Telegram channel adapter (L6 task 4) — "Telegram en premier,
  complet": the first live `ChannelAdapter`, wired to tasks 2/3's identity
  linking and inbound command routing.
  
  Zero-dependency: a small hand-typed client (`createTelegramClient`) calls
  Telegram's plain HTTPS/JSON Bot API directly via `fetch`, following this
  project's established precedent (`@cogenta/import`'s WXR parser,
  `@cogenta/mcp`'s JSON-RPC subset) of a small hand-rolled client over a new
  SDK dependency for a REST API this simple.
  
  Transport: long-polling (`getUpdates`), not a webhook — a webhook needs a
  real public HTTPS endpoint and Telegram's own signature verification, and
  no plane of this project is deployed publicly yet (L9 task 12's scoping).
  Polling works unchanged wherever `cogenta serve` already runs.
  
  Rate limiting: a 429 response is retried using Telegram's own
  `retry_after` value, never a guessed backoff — "Prévoir la file, le
  backoff et le regroupement dès le premier adaptateur."
  
  Message rendering (`renderTelegramMessage`) turns the abstract
  `ChannelMessage` (alert/report/notification) into MarkdownV2 text plus
  inline keyboard buttons, entirely inside this adapter — "on n'écrit pas
  de Markdown Telegram dans le code métier." A button's `callback_data` is
  literally the command text it routes as: a button press goes through the
  exact same `CommandRouter.route()` a typed command does, never a second,
  parallel authorization path. An unlinked identity's message is tried
  once as a linking code (confirmed on success, silent on any failure) —
  "Une identité de canal non liée à un compte est ignorée, sans réponse"
  still holds for everything else.
  
  One new `@cogenta/core` error code: `CHANNEL_TELEGRAM_API_ERROR`.

- [`f52f97f`](https://github.com/cogenta-cms/cogenta/commit/f52f97ff8c553ab44f715b55f37ac726ea335160) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Add the generic signed webhook channel (L6 task 11, the final task of the
  L6 lot) — the security primitive "## Pièges connus" names explicitly:
  "Les webhooks entrants sont une surface d'attaque. Vérification de
  signature obligatoire, fenêtre temporelle, protection contre le rejeu."
  
  `verifyIncomingWebhook` checks all three, mandatory: HMAC-SHA256
  signature authenticity (constant-time comparison, same construction as
  `approvals/signed-link.ts`), timestamp freshness against an injectable
  clock (default 5-minute window), and replay rejection via a bounded
  in-memory `WebhookReplayGuard` — a request failing any check is rejected
  with a distinguishable, typed `CogentaError` (unlike identity-linking's
  deliberately uniform code, there is no enumeration oracle here: a
  webhook secret is either configured correctly or it isn't, and
  distinguishing "bad signature" from "stale timestamp" from "already
  processed" is a legitimate operator need). `signOutgoingWebhook` is the
  matching outbound half `createWebhookAdapter`'s `send()` uses on every
  request — round-trip tested against the real verifier, not just each
  half in isolation.
  
  `createWebhookAdapter` is outbound-only: `capabilities.buttons` is
  `false` (no UI to click — actions render as real signed links, reusing
  the same primitive the email adapter, task 8, already consumes) and
  `capabilities.inbound` is `false` — real inbound command execution for
  an arbitrary third-party caller is a materially larger undertaking
  (a live HTTP route, per-integration identity decisions) than this
  task's actual deliverable, the signing/verification primitive itself,
  which is complete and exercised end-to-end. `verifyIdentity` is an
  honest refusal, matching the email adapter's precedent.
  
  Three new `@cogenta/core` error codes: `CHANNEL_WEBHOOK_SIGNATURE_INVALID`,
  `CHANNEL_WEBHOOK_EXPIRED`, `CHANNEL_WEBHOOK_REPLAY_DETECTED`, plus
  `CHANNEL_WEBHOOK_DELIVERY_FAILED` and `CHANNEL_WEBHOOK_INBOUND_UNSUPPORTED`.
  
  L6 ("Canaux") is now complete — all 11 tasks done.

### Patch Changes

- Updated dependencies [[`f323580`](https://github.com/cogenta-cms/cogenta/commit/f3235809422e16a4e9d34f16e1171d2ebcfaf01a), [`ea82de1`](https://github.com/cogenta-cms/cogenta/commit/ea82de10eba12d520e586b69e1bce733339da26d), [`bcf646e`](https://github.com/cogenta-cms/cogenta/commit/bcf646edfd9810a977161075e639bce760b91864), [`8ae3456`](https://github.com/cogenta-cms/cogenta/commit/8ae3456d346ee2e169fceaa45c3cbaef1df01982), [`0877503`](https://github.com/cogenta-cms/cogenta/commit/0877503bf4a999543d51ce6dda2126471a4852c0), [`dc674b2`](https://github.com/cogenta-cms/cogenta/commit/dc674b2dc8a375b8ace5881a3fb8601855888500), [`b18a02c`](https://github.com/cogenta-cms/cogenta/commit/b18a02c3f5638520794db83bd1adfdb246a4f839), [`6f0b7bd`](https://github.com/cogenta-cms/cogenta/commit/6f0b7bdd457ba8d81e0aa18d0bde9b583bf810af), [`f870177`](https://github.com/cogenta-cms/cogenta/commit/f8701772440a4b3a7d0726b0836b94b7c1b57344), [`fd5ada9`](https://github.com/cogenta-cms/cogenta/commit/fd5ada927327946603a05349c2f87686ef8f003c), [`22bb5b2`](https://github.com/cogenta-cms/cogenta/commit/22bb5b2903b35c79d80a7df0bb99bead1533ba55), [`50d3b40`](https://github.com/cogenta-cms/cogenta/commit/50d3b4041fb5392502711c2bf20f4ec92d2ce76d), [`27e32b5`](https://github.com/cogenta-cms/cogenta/commit/27e32b52ed11e97969e2b319b2e74345bbc1f213), [`962073f`](https://github.com/cogenta-cms/cogenta/commit/962073f3aa5e56e68869c7d14a4b2937e506cfbd), [`59aced9`](https://github.com/cogenta-cms/cogenta/commit/59aced90e97d3aa2a98ab5e7aa067f50e2ceb611), [`b26dd9f`](https://github.com/cogenta-cms/cogenta/commit/b26dd9f636095b126ceb78e69bda50f7f5f8cb52), [`f52f97f`](https://github.com/cogenta-cms/cogenta/commit/f52f97ff8c553ab44f715b55f37ac726ea335160), [`39b6d33`](https://github.com/cogenta-cms/cogenta/commit/39b6d339a52ba97a1437167c15910971eee02383), [`67d188f`](https://github.com/cogenta-cms/cogenta/commit/67d188fb8d3cc7525299f462b2308e9e24e3c12f), [`6322731`](https://github.com/cogenta-cms/cogenta/commit/632273109648e850e415bb179bea6e5ea027c500), [`4921407`](https://github.com/cogenta-cms/cogenta/commit/4921407b4dbd283bdd76cf74d288a79c2ebcab64), [`7d9ed38`](https://github.com/cogenta-cms/cogenta/commit/7d9ed3878de61d54e58a4aa027c72447c118761c), [`046ffa8`](https://github.com/cogenta-cms/cogenta/commit/046ffa85769066150a0d0e8443d0d257ef72239c), [`d10724c`](https://github.com/cogenta-cms/cogenta/commit/d10724cb238399bf7203fff0bc151a832c555ad4), [`a958ee1`](https://github.com/cogenta-cms/cogenta/commit/a958ee12cee1130effb97e95d58fda219e153a4c), [`39fc7a4`](https://github.com/cogenta-cms/cogenta/commit/39fc7a4d490f0a1683ef69dd5495e0ff6494ca72), [`1c5efd2`](https://github.com/cogenta-cms/cogenta/commit/1c5efd24572d6295e5e21f476637adf8ebc92819), [`2a044a1`](https://github.com/cogenta-cms/cogenta/commit/2a044a1689f98a25258b6f45d9baf0b325194c95), [`5ae4e24`](https://github.com/cogenta-cms/cogenta/commit/5ae4e24e59cf807ef7aca5839623fd8a24798435), [`77ff957`](https://github.com/cogenta-cms/cogenta/commit/77ff95771e3fc415d9581e8d51ccae200167703d), [`22ec8de`](https://github.com/cogenta-cms/cogenta/commit/22ec8deec494a2925a943550fcf3c5e1689eb40e), [`3021aa1`](https://github.com/cogenta-cms/cogenta/commit/3021aa1c65d708b1267c662ce925d560f735d7d0), [`b2ecf93`](https://github.com/cogenta-cms/cogenta/commit/b2ecf9310366fcbaf18fbbf2c71bc45fccc577da), [`8d3b27c`](https://github.com/cogenta-cms/cogenta/commit/8d3b27ce2334c7ea6e75182707aa6d6e78688b31), [`ee839be`](https://github.com/cogenta-cms/cogenta/commit/ee839be0c862bea209acd080b6a44bcd41738d5a), [`8d3b27c`](https://github.com/cogenta-cms/cogenta/commit/8d3b27ce2334c7ea6e75182707aa6d6e78688b31), [`40539fc`](https://github.com/cogenta-cms/cogenta/commit/40539fcd48da958dba69f9a32f0b440f868d539f), [`24b1745`](https://github.com/cogenta-cms/cogenta/commit/24b174536c79a7b0f505e1ba4e70d5070fb14f6d), [`e8692eb`](https://github.com/cogenta-cms/cogenta/commit/e8692eba9f47a7a7eee176058f4638abec71dce0), [`3184163`](https://github.com/cogenta-cms/cogenta/commit/318416355a83d88828786344e1ff80e1b113c564), [`1f2eecc`](https://github.com/cogenta-cms/cogenta/commit/1f2eecc754286c9e140511634b465a6536f99f25), [`6ce944f`](https://github.com/cogenta-cms/cogenta/commit/6ce944ffac8e947a979b8dc46a64ee3699b0b402), [`fc13c44`](https://github.com/cogenta-cms/cogenta/commit/fc13c4484c1c01a64b23941622e8308731fd937e), [`f5b0d4c`](https://github.com/cogenta-cms/cogenta/commit/f5b0d4cd8b7a81b36f8c539b38a412b893cb125c), [`1041c9f`](https://github.com/cogenta-cms/cogenta/commit/1041c9fb8c39872350786e5dc5b8a4f84e2b3ff7), [`ed7e7d1`](https://github.com/cogenta-cms/cogenta/commit/ed7e7d1cd73eedff8877c974938b7134bd24ac3b), [`fe1e7b6`](https://github.com/cogenta-cms/cogenta/commit/fe1e7b693d3a5eb8635e783a75863f5613712fb4), [`a609efa`](https://github.com/cogenta-cms/cogenta/commit/a609efa46060a35b048a24e7d03b7bbde414b7a4), [`32dc81a`](https://github.com/cogenta-cms/cogenta/commit/32dc81adac441ecc0b105c4da02e9064ead09b99), [`f0915d5`](https://github.com/cogenta-cms/cogenta/commit/f0915d5b3040512560477cfbb95729a6e69a3f3c), [`269c38b`](https://github.com/cogenta-cms/cogenta/commit/269c38b4df5bae381cadbfa85d5c6fe12353e177), [`ee839be`](https://github.com/cogenta-cms/cogenta/commit/ee839be0c862bea209acd080b6a44bcd41738d5a), [`ee839be`](https://github.com/cogenta-cms/cogenta/commit/ee839be0c862bea209acd080b6a44bcd41738d5a), [`11d592b`](https://github.com/cogenta-cms/cogenta/commit/11d592bbca9cea415c95aa0edb4a85aef8b05174), [`6a84427`](https://github.com/cogenta-cms/cogenta/commit/6a84427da789abdce1f61feeef7c1ff5bc7fb9f5), [`64b43fb`](https://github.com/cogenta-cms/cogenta/commit/64b43fb661784c855c1375dfcf995999198e93d3), [`c93a5f7`](https://github.com/cogenta-cms/cogenta/commit/c93a5f709bce8b380c270a1b4ef31dac86293535), [`1c5efd2`](https://github.com/cogenta-cms/cogenta/commit/1c5efd24572d6295e5e21f476637adf8ebc92819), [`163d88b`](https://github.com/cogenta-cms/cogenta/commit/163d88bc594b457a06e19ce39e4fbe9e4693e4d8), [`73acd6f`](https://github.com/cogenta-cms/cogenta/commit/73acd6f40a6c1904fde717891f04079d930a0e43), [`1c5efd2`](https://github.com/cogenta-cms/cogenta/commit/1c5efd24572d6295e5e21f476637adf8ebc92819), [`696c163`](https://github.com/cogenta-cms/cogenta/commit/696c163c05bb981413e52af74d63dcbcbe72c99e), [`d5896bb`](https://github.com/cogenta-cms/cogenta/commit/d5896bb8bbabb43873e82deb1acfdb818def201b), [`693697e`](https://github.com/cogenta-cms/cogenta/commit/693697ed41174c027c5acaa43abb3a9c0e41bbab), [`ee839be`](https://github.com/cogenta-cms/cogenta/commit/ee839be0c862bea209acd080b6a44bcd41738d5a)]:
  - @cogenta/core@0.1.0
  - @cogenta/agents@0.1.0
