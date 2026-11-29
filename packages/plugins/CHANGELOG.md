# @cogenta/plugins

## 0.9.8

### Patch Changes

- Updated dependencies [[`659bf4b`](https://github.com/cogenta-cms/cogenta/commit/659bf4b37eeeb30ab716e5e544c7d2869239cea4)]:
  - @cogenta/render@0.6.9
  - @cogenta/agents@0.13.2

## 0.9.7

### Patch Changes

- Updated dependencies [[`684cbde`](https://github.com/cogenta-cms/cogenta/commit/684cbdefdd6afdb1d05349af8358c52a7ecc6949)]:
  - @cogenta/core@0.17.0
  - @cogenta/agents@0.13.1
  - @cogenta/render@0.6.8

## 0.9.6

### Patch Changes

- Updated dependencies [[`12bce25`](https://github.com/cogenta-cms/cogenta/commit/12bce25494679789a304947536be285f48e4bd9d), [`e9c7305`](https://github.com/cogenta-cms/cogenta/commit/e9c73055e6d239329e235ef6535755721c12b424), [`e91dd58`](https://github.com/cogenta-cms/cogenta/commit/e91dd585f940c9931edcb3bf93558587d76b2c84)]:
  - @cogenta/agents@0.13.0
  - @cogenta/core@0.16.0
  - @cogenta/render@0.6.7

## 0.9.5

### Patch Changes

- Updated dependencies [[`918ec73`](https://github.com/cogenta-cms/cogenta/commit/918ec73afb4802482ea74861524bc123c8a58696)]:
  - @cogenta/agents@0.12.0
  - @cogenta/core@0.15.0
  - @cogenta/render@0.6.6

## 0.9.4

### Patch Changes

- [#63](https://github.com/cogenta-cms/cogenta/pull/63) [`fa456a6`](https://github.com/cogenta-cms/cogenta/commit/fa456a6505b00dc64fe55a3970aa1637893d1a78) Thanks [@georgesmomo](https://github.com/georgesmomo)! - A plugin's `http.fetch` capability now refuses a response body over 1 MiB, times out a slow body, and cancels the host-side request when the plugin run ends (finished, timed out or killed). Capability handlers receive an optional `signal` in their call context.

- [#63](https://github.com/cogenta-cms/cogenta/pull/63) [`fa456a6`](https://github.com/cogenta-cms/cogenta/commit/fa456a6505b00dc64fe55a3970aa1637893d1a78) Thanks [@georgesmomo](https://github.com/georgesmomo)! - The agent `http.fetch` tool and the plugin `http.fetch` capability now resolve the host, refuse loopback, private, link-local and other non-public addresses, and connect to the address they checked, so a granted or allowed host name no longer reaches the internal network. No configuration option for internal hosts exists, so there is no opt-in: private targets are always refused. A site served only from a private address (for example a development site on localhost) can therefore no longer be fetched by the agent tool.
- Updated dependencies [[`c49ac14`](https://github.com/cogenta-cms/cogenta/commit/c49ac14ff306c450e79ec7633958d59959d5066d), [`c49ac14`](https://github.com/cogenta-cms/cogenta/commit/c49ac14ff306c450e79ec7633958d59959d5066d), [`aa45232`](https://github.com/cogenta-cms/cogenta/commit/aa4523234087a1ac9a3150dfd7d674941065bb75), [`fa456a6`](https://github.com/cogenta-cms/cogenta/commit/fa456a6505b00dc64fe55a3970aa1637893d1a78), [`fa456a6`](https://github.com/cogenta-cms/cogenta/commit/fa456a6505b00dc64fe55a3970aa1637893d1a78), [`4c77f27`](https://github.com/cogenta-cms/cogenta/commit/4c77f27ca0f3f01946a840dc991754cb02be2cb2), [`4c77f27`](https://github.com/cogenta-cms/cogenta/commit/4c77f27ca0f3f01946a840dc991754cb02be2cb2), [`fa456a6`](https://github.com/cogenta-cms/cogenta/commit/fa456a6505b00dc64fe55a3970aa1637893d1a78), [`fa456a6`](https://github.com/cogenta-cms/cogenta/commit/fa456a6505b00dc64fe55a3970aa1637893d1a78), [`fa456a6`](https://github.com/cogenta-cms/cogenta/commit/fa456a6505b00dc64fe55a3970aa1637893d1a78)]:
  - @cogenta/core@0.14.4
  - @cogenta/agents@0.11.4
  - @cogenta/render@0.6.5

## 0.9.3

### Patch Changes

- Updated dependencies [[`888ad6c`](https://github.com/cogenta-cms/cogenta/commit/888ad6cb175db45f122b31b06257857ee870ea10), [`46609d7`](https://github.com/cogenta-cms/cogenta/commit/46609d7bd77f08332a8c8e04f9ff0caafcfca290), [`888ad6c`](https://github.com/cogenta-cms/cogenta/commit/888ad6cb175db45f122b31b06257857ee870ea10)]:
  - @cogenta/core@0.14.3
  - @cogenta/agents@0.11.3
  - @cogenta/render@0.6.4

## 0.9.2

### Patch Changes

- Updated dependencies [[`b32a6bd`](https://github.com/cogenta-cms/cogenta/commit/b32a6bd051ab887f8f14507693abccf34ee655e8), [`8be2bbd`](https://github.com/cogenta-cms/cogenta/commit/8be2bbde2b335367f1dba1b35dbd640447d30214)]:
  - @cogenta/render@0.6.3
  - @cogenta/core@0.14.2
  - @cogenta/agents@0.11.2

## 0.9.1

### Patch Changes

- [#40](https://github.com/cogenta-cms/cogenta/pull/40) [`8b366d5`](https://github.com/cogenta-cms/cogenta/commit/8b366d5ef7aaab8051a3c827616c432d58541ac7) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Require zod 4.6.7 or later (GHSA-mrhx-c7xc-m3w5): validating an array larger than its `.max()` no longer builds one issue per element. The transitive copies pulled by `@langchain/core` are held to the same version.
- Updated dependencies [[`8b366d5`](https://github.com/cogenta-cms/cogenta/commit/8b366d5ef7aaab8051a3c827616c432d58541ac7), [`5c2f75a`](https://github.com/cogenta-cms/cogenta/commit/5c2f75a43d934265a4a8d98a1667ef90f75ac668), [`8b366d5`](https://github.com/cogenta-cms/cogenta/commit/8b366d5ef7aaab8051a3c827616c432d58541ac7), [`8b366d5`](https://github.com/cogenta-cms/cogenta/commit/8b366d5ef7aaab8051a3c827616c432d58541ac7), [`8b366d5`](https://github.com/cogenta-cms/cogenta/commit/8b366d5ef7aaab8051a3c827616c432d58541ac7), [`5c2f75a`](https://github.com/cogenta-cms/cogenta/commit/5c2f75a43d934265a4a8d98a1667ef90f75ac668), [`8b366d5`](https://github.com/cogenta-cms/cogenta/commit/8b366d5ef7aaab8051a3c827616c432d58541ac7)]:
  - @cogenta/core@0.14.1
  - @cogenta/agents@0.11.1
  - @cogenta/render@0.6.2

## 0.9.0

### Minor Changes

- [#29](https://github.com/cogenta-cms/cogenta/pull/29) [`d1231ec`](https://github.com/cogenta-cms/cogenta/commit/d1231ecea97b3b472a78bef07931e32fedcde900) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Security review of 2026-10-21 — every finding fixed, each with a test that failed before the fix.
  
  - **Theme sandbox ran untrusted code in the server** (critical). Validating a sandbox write imported the file into the `cogenta serve` process, so a theme ZIP or a file written by the theme agent ran with the server's environment and database. Sandbox modules are now imported, previewed and checked only in a child process under Node's permission model (`--permission`, the sandbox and installed packages readable, empty environment): `@cogenta/plugins` gains `runIsolatedModule({ readPaths })`, `inspectIsolatedModule` and `moduleReadPaths`. A deploy also refuses sources using `process`, `globalThis`, dynamic `import()` and similar, and the admin says plainly that a deployed theme runs with the site's rights.
  - **Plugin sandbox escape**: a refused SDK call rejected with an error of the host realm, whose `constructor` reached the real `process` (and with it unrestricted `fetch`). Errors now cross as strings.
  - **Stored XSS through `javascript:` links**: contract B accepted `javascript:`, `vbscript:` and `data:` in call-to-action targets, rich-text links, `url`-format fields and logo links. They are refused on write (`isScriptUrl`, `@cogenta/blocks`) and neutralised on output for every theme and plugin tree (`safeUrlAttribute` in `@cogenta/theme-kit`'s `serialize`). The admin's theme previews are iframes with scripting disabled (`sandbox`).
  - **Sign-in brute force**: the attempt is now reserved before the password is checked (`RateLimiter.reserve`), closing a race that allowed ~1,000 guesses per window; failures are counted per account and address, the account alone only at ten times the threshold (no lockout of an owner by a stranger); an unknown address costs the same password check; the reset mail is sent without making the answer wait. Changing one's password signs out every other session.
  - **Open redirects**: `/_cogenta/unlock`'s `next`, prefix redirect rules (`/blog/*` → `/` asked for `/blog//evil.example`) and redirect rows (also written by the Site Monitor agent) can no longer point off-site.
  - **Denial of service**: about 70 regular expressions that backtracked quadratically (a URL of 16,000 slashes held the event loop for a second; a hostile e-mail in a public form or comment, longer) are rewritten in linear form; anonymous request bodies are capped at 1 MiB (a public form's file upload keeps its own ceiling); a PDF's total decompression is bounded; a password-protected page also has a per-page attempt ceiling.
  - **AI**: tool results reach the model as escaped DATA blocks (R8); a delegated agent never gets more autonomy than its delegator (`stricterAutonomy`); private and password-protected entries are no longer indexed for the assistant's chat; moving a provider's endpoint requires its API key again (`PROVIDER_KEY_REQUIRED`, a new error code), so a stolen session cannot send the saved key elsewhere; changes to agents, providers, skills, prompts and MCP connections are recorded in the audit log; a disabled account loses its rights on linked chat channels at once; linking and approval codes are drawn without modulo bias.
  - **Import**: a WordPress media download checks every redirect hop as a public address and stores the file under the type its bytes deserve.

### Patch Changes

- [#36](https://github.com/cogenta-cms/cogenta/pull/36) [`96b7dd8`](https://github.com/cogenta-cms/cogenta/commit/96b7dd84544b24b938ef812e3ee5bf892770241e) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Appearance, widgets, plugins, SEO and redirects polish: a redirect source or target with a scheme (for example `javascript:`) is refused, plugin manifest errors no longer name server paths, the public theme toggle changes the page on its first click, the 404 and search pages are legible in dark mode, and several theme control borders reach 3:1 contrast.
- Updated dependencies [[`d1231ec`](https://github.com/cogenta-cms/cogenta/commit/d1231ecea97b3b472a78bef07931e32fedcde900), [`96b7dd8`](https://github.com/cogenta-cms/cogenta/commit/96b7dd84544b24b938ef812e3ee5bf892770241e), [`96b7dd8`](https://github.com/cogenta-cms/cogenta/commit/96b7dd84544b24b938ef812e3ee5bf892770241e), [`d1231ec`](https://github.com/cogenta-cms/cogenta/commit/d1231ecea97b3b472a78bef07931e32fedcde900)]:
  - @cogenta/agents@0.11.0
  - @cogenta/core@0.14.0
  - @cogenta/render@0.6.1

## 0.8.7

### Patch Changes

- [#28](https://github.com/cogenta-cms/cogenta/pull/28) [`c6032a2`](https://github.com/cogenta-cms/cogenta/commit/c6032a2ce5ff93828e7a4797a4f2cea423e86522) Thanks [@georgesmomo](https://github.com/georgesmomo)! - A plugin's time limit no longer includes the time its isolated process takes
  to start. Starting a permission-restricted Node process can alone take more
  than a second on a loaded shared host or on Windows, and the limit (two
  seconds by default) used to run from the moment the process was forked, so a
  healthy plugin could be killed and reported as `timeout` before any of its code
  ran. The plugin's clock now starts when its code is handed over; a process that
  never comes up is still stopped after thirty seconds, reported as `crash`.

- [#28](https://github.com/cogenta-cms/cogenta/pull/28) [`7a09969`](https://github.com/cogenta-cms/cogenta/commit/7a099698df03798e818c3c9711098e855c388186) Thanks [@georgesmomo](https://github.com/georgesmomo)! - The same start-up allowance now applies when a plugin or a theme module runs
  in a worker thread (the fallback runtime, and the sandbox that renders a theme
  under construction): the time limit runs from the moment the thread executes,
  so a loaded host no longer reports "module render worker timed out" for a theme
  that renders in milliseconds.
- Updated dependencies [[`dcf76f4`](https://github.com/cogenta-cms/cogenta/commit/dcf76f4ef93be5bae52196a5a610df4f0a36dfba), [`c082c31`](https://github.com/cogenta-cms/cogenta/commit/c082c31a106cd1c8ea3d4d7a7c7600a7e4d61aab), [`ab0bf4f`](https://github.com/cogenta-cms/cogenta/commit/ab0bf4fe4d79d668e857ecc13cc882a80179e10b), [`ab0bf4f`](https://github.com/cogenta-cms/cogenta/commit/ab0bf4fe4d79d668e857ecc13cc882a80179e10b), [`ab0bf4f`](https://github.com/cogenta-cms/cogenta/commit/ab0bf4fe4d79d668e857ecc13cc882a80179e10b), [`c082c31`](https://github.com/cogenta-cms/cogenta/commit/c082c31a106cd1c8ea3d4d7a7c7600a7e4d61aab), [`7a901c4`](https://github.com/cogenta-cms/cogenta/commit/7a901c417fc818604581927a6bff065ead265df2), [`9cbd623`](https://github.com/cogenta-cms/cogenta/commit/9cbd623fa7898f276d82c72f2467aa8f5ee39785), [`c082c31`](https://github.com/cogenta-cms/cogenta/commit/c082c31a106cd1c8ea3d4d7a7c7600a7e4d61aab), [`c082c31`](https://github.com/cogenta-cms/cogenta/commit/c082c31a106cd1c8ea3d4d7a7c7600a7e4d61aab), [`c082c31`](https://github.com/cogenta-cms/cogenta/commit/c082c31a106cd1c8ea3d4d7a7c7600a7e4d61aab)]:
  - @cogenta/core@0.13.0
  - @cogenta/agents@0.10.0
  - @cogenta/render@0.6.0

## 0.8.6

### Patch Changes

- Updated dependencies [`8bd7c89`, `8bd7c89`, `8bd7c89`]:
  - @cogenta/agents@0.9.0
  - @cogenta/render@0.5.0

## 0.8.5

### Patch Changes

- Updated dependencies [`4747d81`, `2a34b50`]:
  - @cogenta/core@0.12.0
  - @cogenta/render@0.4.0
  - @cogenta/agents@0.8.6

## 0.8.4

### Patch Changes

- Updated dependencies []:
  - @cogenta/agents@0.8.5
  - @cogenta/render@0.3.6

## 0.8.3

### Patch Changes

- Updated dependencies []:
  - @cogenta/agents@0.8.4
  - @cogenta/render@0.3.5

## 0.8.2

### Patch Changes

- Updated dependencies []:
  - @cogenta/agents@0.8.3
  - @cogenta/render@0.3.4

## 0.8.1

### Patch Changes

- Updated dependencies []:
  - @cogenta/agents@0.8.2
  - @cogenta/render@0.3.3

## 0.8.0

### Minor Changes

- Three fixes to the blocks and widgets a plugin provides
  
  **Uninstalling a plugin now really degrades a page instead of emptying it.** It
  did not: once the plugin was gone, nothing knew what its block had been or what
  to fall back on, so the block vanished along with the words someone wrote in it
  — while the release notes said otherwise. A site now records what each plugin
  declares (`cogenta_plugin_provisions`, `createPluginProvisionStore`), and a type
  whose plugin is no longer installed stays registered: the content still
  validates, the page can still be saved, and the renderer still finds the
  fallback the manifest named.
  
  **A page's plugin blocks render with bounded overlap** rather than one process
  start after another — four at a time, deliberately under the runtime's ceiling
  of eight so one page cannot spend the whole site's budget on itself.
  
  **A plugin can ship a stylesheet** (`provides.styles`), static CSS from its
  package served from the site's own origin under the file's digest. A block
  nobody can style was half a feature. `checkPluginStylesheet` is exported so a
  plugin author's test runs the host's own rules: no `@import`, no `url()` that is
  not an inline image (a URL in a selector is how CSS becomes an exfiltration
  channel), no script under another name. Comments are stripped first — found by
  this project's own example being refused for documenting the rule it follows.
  
  **`cogenta plugin check` now says what a plugin adds** — its blocks and what each
  degrades to, its widget types, and whether its stylesheet would be served. Run
  against this repository's own example it immediately found a block that would
  vanish on uninstall, which is why a `prose` fallback with no field mapping now
  keeps the block's own text as paragraphs rather than nothing.

## 0.7.0

### Minor Changes

- A plugin can declare a block, and it becomes a real block of the site
  
  `provides.blocks` has been in the manifest shape since L7 with nothing reading
  it. It now carries what registering a block actually needs: a label, a field
  schema declared as data, an optional heading level, and `fallbackFrom` — where
  the fallback block's fields take their values from.
  
  That last one is what makes falling back a promise the site can keep: a
  `countdown`'s data does not satisfy `prose`'s schema, so "it degrades to prose"
  would have meant "it disappears". Naming the mapping makes the degradation
  something the plugin author decided and a reader can check.
  
  `@cogenta/blocks` gains `blockFieldFromDeclaration`/`blockSchemaFromDeclaration`:
  a block schema written as data rather than as calls to `f.*`, built by those
  same constructors, so a declared block is a first-class block — same validator,
  same envelope, same fallback chain. Nothing here knows what a plugin is.
  
  `@cogenta/cli` gains `pluginBlockDefinitions`, `collectPluginBlocks` (which
  reports a name already taken instead of overwriting someone else's block) and
  `pluginBlockFallback`. Contract B is untouched: a plugin block never joins the
  seventeen of the vocabulary, it is registered beside them.

- A plugin can provide a widget type, not only a block
  
  `provides.widgets` declares a type and the settings it holds, the same way
  `provides.blocks` declares a block. Deliberately without a fallback, unlike a
  block: a widget is chrome, not content — one that cannot render is simply not
  drawn, its settings stay in the database, and reinstalling the plugin brings it
  back exactly as it was.
  
  `@cogenta/widgets` accepts `extraTypes` on the store and on
  `validateWidgetSettings`: a type a plugin provides is validated against the
  schema that plugin declared, and a type nothing can render is still refused —
  the store must never hold a widget no one can draw.
  
  `@cogenta/theme-kit`'s `ResolvedWidget` gains a member carrying markup the host
  already produced (contract D `theme@1.7`, same bump as the blocks). Every theme
  gets it for free: widget areas are rendered by `renderWidgetArea`, which lives
  here rather than in each theme. The section still carries the plugin's own type
  name in its class, so a theme styles `cg-widget--openingHours` like any other.
  
  `@cogenta/blocks` gains `declaredObjectSchema`, the settings-object counterpart
  of `blockSchemaFromDeclaration`.

### Patch Changes

- Document how a plugin adds a block or a widget to a page
  
  `docs/guide-plugin.md` gains the section people ask for first: declaring a block
  and a widget, rendering them as a tree, what the host refuses and why, what it
  costs, and what the admin does with them on its own.
  
  `examples/plugin-starter` — the template the guide points at — now provides both,
  and its own test runs them in the real sandbox and compares the tree, so the
  example cannot rot into a lie.
- Updated dependencies []:
  - @cogenta/agents@0.8.1
  - @cogenta/render@0.3.2

## 0.6.0

### Minor Changes

- Manage plugins the way a person would, not the way the filesystem does
  
  A plugin manifest may now carry a `title`: what to call it in front of a
  person, when that is not what a package may be called. `name` stays the
  package name everything is keyed on.
  
  `@cogenta/cli` gains starting points a plugin can be created from — react to a
  publication, serve a page, run something daily, or start from scratch — each
  one code that already validates and runs, plus `uninstallPlugin` (which keeps
  a copy under `.cogenta/plugin-versions/`) and `describePluginSandboxes`, which
  lists drafts from their manifests without evaluating their code.
  
  `cogenta serve` gains `DELETE /api/plugins/:name` (uninstall, revoking its
  grants), `POST /api/plugins/:name/state` (turn a plugin off or on) and
  `DELETE /api/plugins/sandbox/:id` (throw a draft away); `POST
  /api/plugins/sandbox` now takes a `name` and a `template` and derives the
  directory. `GET /api/plugins` reports each plugin's disabled state and
  describes drafts rather than listing directory names.
  
  A plugin can now be disabled with the reason `'manual'` — a person turned it
  off, which is not a violation but is the same answer to "may it run?".

- Run plugins in a permission-restricted child process, not a worker thread
  
  A `vm` context is not a security boundary on its own: the known escape paths are
  closed and tested, but Node's own documentation is explicit about it. `runIsolated`
  now forks the guest with `--permission`, read access to the guest directory only,
  an empty environment and a heap ceiling, so even a total sandbox escape lands where
  `fs` and `child_process` answer `ERR_ACCESS_DENIED`.
  
  A runtime older than Node 22.5 falls back to the worker thread and says so once
  through `process.emitWarning`. Every `IsolatedRunResult` now carries `isolation`
  (`'process'` or `'worker'`), and `RunIsolatedOptions` accepts `isolation` for a
  caller that needs the thread on purpose.

- A plugin reacts to what happens on the site (L31 step 2). `cogenta serve` now loads the plugins a site has installed and hands each content lifecycle event (`content.publish`, `content.unpublish`, `content.delete`) to the plugins whose manifest subscribes to it, calling their `onContentEvent` handler inside the isolated worker with the capabilities they were really granted. A plugin can never break a write: an event fires after the write landed, and one that throws, times out or has been disabled is logged and skipped while the publish stands. `provides.eventSubscriptions` is validated against the closed event set (`PLUGIN_EVENT_NAMES`), so a plugin can no longer wait for an event no site emits.

- Capabilities a plugin can actually use (L31 step 3). Five more are implemented and wired into `cogenta serve` and `cogenta plugin run`: `schema.read` (the site's collections and fields), `content.write_draft` (creates or updates a draft and never publishes it — what a plugin writes stays invisible until a human publishes), `content.publish`, `content.delete` (to the trash, reversible since `schema@2.0`) and `media.read` (metadata, never bytes). The four content capabilities can now name the collection they apply to (`content.write_draft:article`), re-checked on every call the way `http.fetch` re-checks a hostname; the bare form still means every collection. `cogenta plugin grant` refuses a capability nothing implements rather than handing a plugin a method that does nothing, and `isCapabilityImplemented`/`IMPLEMENTED_CAPABILITY_NAMES` say which those are.

- A plugin serves a page and works on a cadence (L31 step 2). `provides.routes` mounts each declared path under `/_cogenta/plugins/<plugin name>`, a reserved prefix where a plugin can never shadow a site page nor be shadowed by one; the plugin's `onRequest` handler receives the method, path, query and body (text, 64 KiB cap) and answers with a status, one content type from a known list, and a body — never a header, so it cannot set a cookie on the site's origin or turn its answer into a download. `provides.schedules` registers real tasks on the site's own scheduler (`plugin:<name>:<schedule>`), which run on the same tick, take the same multi-replica claim, and can be run by hand from the "Tâches planifiées" screen. Both are validated in the manifest, and a plugin that throws is logged and answered for — a 500 with nothing of its error in the body.

- A sandbox to write a plugin in (L31 step 4). `.cogenta/plugin-sandbox/<id>/` is where a plugin is written before any site runs it — the same shape the theme workshop already proved, and what makes it safe to let an agent write code: a path that resolves outside the sandbox is refused lexically *and* on the real filesystem (a symlink pointing out is caught), `check` refuses a plugin whose manifest does not validate, whose code does not evaluate in the real isolated worker, whose declared events, routes or schedules have no matching handler, or that asks for a capability nothing implements, and `deploy` never silently replaces an installed plugin — it keeps a copy of what it replaced. Installing grants nothing: a freshly deployed plugin holds no capability until a person grants one. `cogenta plugin sandbox new|list|files|check|deploy|delete` drives all of it, and `runIsolated`'s new `describeHandlers` reports what a plugin exposes without running any of it. `@cogenta/core` gains `PLUGIN_SANDBOX_PATH_ESCAPE` and `PLUGIN_SANDBOX_INVALID`.

- **Breaking, released as a minor**: no package in this pre-alpha workspace has ever used `major`, since a major on 0.x would send it to 1.0.0 and claim a stability the project does not have (same judgement as ADR-0022's changesets). Two real escapes closed, found by a security review of L31 (2026-09-16), both reproduced with working proofs before the fix.
  
  **The sandbox held objects of the worker's own realm.** The `vm` context was handed the worker's `console`, `Math`, `JSON`, `Promise` and `setTimeout`, and `setTimeout.constructor` is that realm's `Function`: `setTimeout.constructor('return process')()` returned the real `process` — filesystem, `child_process`, and the site's `.env` with it — from any plugin, with no capability granted. Everything a plugin can touch is now built *inside* the context; the single bridge to the host has a null prototype and is deleted from the global after bootstrap; values cross as JSON so no prototype chain leads out. Six escape paths are regression tests.
  
  **A manifest was executed in the host process.** `plugin.manifest.mjs` was an imported module, so every boot ran one per installed plugin and *inspecting* a sandbox ran the very code being reviewed, before any signature or capability check. A manifest is now `plugin.manifest.json` — read, parsed, never executed — and an executable manifest is refused by name. **Breaking**: a plugin must ship `plugin.manifest.json`; `definePlugin` remains for writing and validating one.
  
  Also: `http.fetch` re-checks the granted hostname on every redirect hop (five maximum) instead of only the first, closing SSRF through a granted host that redirects inward; plugin route responses are served with `Content-Security-Policy: sandbox; default-src 'none'` and `nosniff`, so markup a plugin wrote cannot read the admin session token from the site's own origin; at most eight plugin runs are in flight at once (503 past that) so a public plugin route cannot exhaust the host; and a plugin's response body is capped at 1 MiB. Installing a plugin, granting a capability and revoking one are recorded in the audit log.

### Patch Changes

- Updated dependencies [`f10fe19`, `614f545`]:
  - @cogenta/agents@0.8.0
  - @cogenta/core@0.11.0
  - @cogenta/render@0.3.1

## 0.5.0

### Minor Changes

- Plugins actually run (L31 step 1). A plugin's code now lives in a file its manifest names (`main`, `plugin.js` by default), which `readPluginCode` reads and a signature covers — signing a plugin covers its code and not only its manifest, so changing one character of it invalidates the signature. The worker protocol gains a structured invocation: `runPlugin(…, { invoke, input })` calls one named handler of the plugin with a payload, instead of a caller building a code string per call. A site holds its plugins in one directory per plugin under `plugins/` (`loadInstalledPlugins`, configurable with `plugins.dir`, switched off entirely with `plugins.enabled: false`), and `cogenta plugin list|check|grant|revoke|run` is the hand path onto all of it — running a plugin against the site's real database and storage, with only the capabilities it has really been granted. `cogenta serve` still calls no plugin: an extension point (content events, a public route, a scheduled job) is the next step.

### Patch Changes

- Updated dependencies [[`050485d`](https://github.com/cogenta-cms/cogenta/commit/050485d05079937ec90afc4e9e3d28c7ff1d0c63), `166b71e`, [`bea9ead`](https://github.com/cogenta-cms/cogenta/commit/bea9eadcae2d5d49e3272eeb2437d135ee012c37), [`7944c60`](https://github.com/cogenta-cms/cogenta/commit/7944c609bcc66874b14ab8d4eb950ec337585de0), `8153b2d`]:
  - @cogenta/agents@0.7.1
  - @cogenta/core@0.10.0
  - @cogenta/render@0.3.0

## 0.4.1

### Patch Changes

- Updated dependencies [[`b305d67`](https://github.com/cogenta-cms/cogenta/commit/b305d672ca44858646f3929d08bf37a66bd47a3d), [`8f0e946`](https://github.com/cogenta-cms/cogenta/commit/8f0e946573b8d8b31c89c956bb75d9a1eb6061a2), [`a07af67`](https://github.com/cogenta-cms/cogenta/commit/a07af679fbf5bede790acf95c430f8e23a66bb81), [`8aa73b8`](https://github.com/cogenta-cms/cogenta/commit/8aa73b8f6aea971e23ad72a744ccb5a251d59ac9), [`0e346da`](https://github.com/cogenta-cms/cogenta/commit/0e346da6204f91c0efa47066667e127c76c4ecde), [`489ad82`](https://github.com/cogenta-cms/cogenta/commit/489ad82ec4703bb362638b7930d485ffd47316f0), [`d222023`](https://github.com/cogenta-cms/cogenta/commit/d222023000e4933c5c8cefe21bb1c64fafd34b67)]:
  - @cogenta/agents@0.7.0
  - @cogenta/core@0.9.0
  - @cogenta/render@0.2.4

## 0.4.0

### Minor Changes

- [`b787f61`](https://github.com/cogenta-cms/cogenta/commit/b787f61d271325ef731f725793a323a2269e5e2a) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Fiche 73 task 3 — new `runIsolatedModule(options)`, a sibling to `runIsolated` that
  does a real `await import()` of an ES module inside an isolated worker and calls one
  of its named exports, rather than `runIsolated`'s import-less `vm.Script` string.
  
  This is the sizing/proof the fiche's own piège n°1 asked for before the rest of the
  theme sandbox could be estimated: the real unknown was never "can a plain
  `HtmlElement`-shaped tree cross the worker boundary" (it already does, via the same
  JSON round-trip `runIsolated` already uses) — it is that a theme's `RenderContext`
  carries live, host-bound methods (`t()`, `content.entry()`, ...) a theme calls
  *during* rendering. `runIsolatedModule` answers that with a generalised version of
  the same request/reply RPC `runIsolated` already proves for plugin capabilities: a
  caller names arbitrary host callbacks, and the worker hands the module one flat,
  RPC-backed callback object as its last argument.
  
  Carries a real, weaker isolation guarantee than `runIsolated`, on purpose and
  documented rather than hidden: a genuine `import()` has no `vm` boundary stopping it
  from reaching `node:fs`/`node:net` (proven by a dedicated test). Safety for a real
  theme has to come from elsewhere — `verifyTheme`'s static import scan, already wired
  in fiche 73's task 1, refusing a theme before its code ever reaches a worker like
  this one — plus the same `env: {}`/bounded `resourceLimits`/host-side timeout
  `runIsolated` already gives every worker.
  
  Nothing in this change wires `runIsolatedModule` into `cogenta serve` or into real
  theme rendering — that remains fiche 73's task 4 (the sandbox/preview route), which
  this task's own estimate now has a concrete mechanism to build on.

- [`b0c8677`](https://github.com/cogenta-cms/cogenta/commit/b0c86775f2fe8d68bce3a5b248803911b57ed71f) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Fiche 73 task 4 — the theme sandbox itself: a working directory outside `themes/`
  (`<projectRoot>/.cogenta/theme-sandbox/<id>/`), so in-progress edits — hand-written or
  AI-generated — never touch a theme a real request could resolve mid-edit.
  
  New in `@cogenta/cli`'s `theme-sandbox.ts`: `createSandbox` (a fresh, empty working
  directory), `cloneThemeIntoSandbox` (a real, recursive file copy from an existing local
  theme — never a symlink or junction, which behaves differently across platforms — and a
  clear, actionable error for a built-in npm-packaged theme, which has no folder here to
  clone from), `listSandboxIds`, and `renderSandboxPreview`.
  
  `renderSandboxPreview` re-reads the sandbox directory on every call (no reload daemon —
  a preview is one explicit click, never a continuous stream) and renders it through fiche
  73 task 3's `runIsolatedModule` — never in the `cogenta serve` process itself. It is
  deliberately NOT gated on `verifyTheme`'s security scan the way a deployment will be
  (task 5): a preview has to show the sandbox's code exactly as it behaves right now, valid
  for deployment or not. The isolation this preview carries is `runIsolatedModule`'s own,
  already-documented, worker-level guarantee — not a full sandbox against a forbidden
  import — matching ADR-0034's "point de vigilance" rather than overselling it. Preview
  content is fixed and database-free, the same reasoning `renderThemeGalleryPreview`
  already uses: nothing here can leak a real entry.
  
  `@cogenta/plugins`: `runIsolatedModule`/`RunIsolatedModuleOptions` (task 3) are now
  re-exported from the package's public entry point, not just internal.
  
  `@cogenta/core`: two new error codes, `THEME_SANDBOX_SOURCE_NOT_FOUND` and
  `THEME_SANDBOX_IMAGE_UNSUPPORTED`.
  
  Not yet included, honestly: no `GET /admin/theme-sandbox/<id>` HTTP route is wired into
  `cogenta serve` yet — this task delivers the underlying mechanism, tested end to end
  with real filesystem fixtures and real isolated-worker renders, for a route to be wired
  onto next. Nothing here is reachable from outside the process yet, so there is no new
  public surface to secure in the meantime.

### Patch Changes

- Updated dependencies [`c9dffa4`, [`10db071`](https://github.com/cogenta-cms/cogenta/commit/10db07162f24b56d750770480ebb2b5e2868773a), [`b0c8677`](https://github.com/cogenta-cms/cogenta/commit/b0c86775f2fe8d68bce3a5b248803911b57ed71f), `c9dffa4`, [`858aec8`](https://github.com/cogenta-cms/cogenta/commit/858aec8a332fe434975e34b6f9b2a1ec173b65cd)]:
  - @cogenta/agents@0.6.0
  - @cogenta/core@0.8.0
  - @cogenta/render@0.2.3

## 0.3.3

### Patch Changes

- Updated dependencies [[`c5723d4`](https://github.com/cogenta-cms/cogenta/commit/c5723d428ae3616e9da442b2321c4f5e1480b8c4)]:
  - @cogenta/agents@0.5.1

## 0.3.2

### Patch Changes

- Updated dependencies [[`13a7989`](https://github.com/cogenta-cms/cogenta/commit/13a79891c3e0c64137ac74e838c4a30fc03e9f7f), [`89e7579`](https://github.com/cogenta-cms/cogenta/commit/89e7579129712a5978ff57b884151731f5c340ea)]:
  - @cogenta/agents@0.5.0
  - @cogenta/core@0.7.0
  - @cogenta/render@0.2.2

## 0.3.1

### Patch Changes

- Updated dependencies [[`b85ce4e`](https://github.com/cogenta-cms/cogenta/commit/b85ce4edad72ff065cd63c852a9f42aeefc5ab9a), [`9da8702`](https://github.com/cogenta-cms/cogenta/commit/9da8702147864416ea2c27f47dd534444999d9da), [`0c42a6e`](https://github.com/cogenta-cms/cogenta/commit/0c42a6e1459d03f16c281befb36889c3ecac8e7c), [`bde02b5`](https://github.com/cogenta-cms/cogenta/commit/bde02b518f98a8d4cbc58544ea809c658b8dee7b), [`06c6177`](https://github.com/cogenta-cms/cogenta/commit/06c61776844c6d2e2bf5bfca7a1425e32c7d2ed6), [`e421dde`](https://github.com/cogenta-cms/cogenta/commit/e421dde6162a8a8e81f5c4b95ef99efd6af69128), [`76c000f`](https://github.com/cogenta-cms/cogenta/commit/76c000f12a5200d0664cc904bf52b90343da0768), [`df06c56`](https://github.com/cogenta-cms/cogenta/commit/df06c56cf17b17fe7a636e03e712698d895e5db4)]:
  - @cogenta/core@0.6.0
  - @cogenta/agents@0.4.0
  - @cogenta/render@0.2.1

## 0.3.0

### Minor Changes

- 750a10b: L24 task 4: the admin "Skills" screen (`AgentSkillStore`, L22 task 1bis) now stores each skill the same way L7's marketplace registry already does — `<dir>/<id>/SKILL.md` (frontmatter + body), the exact format a real Claude Code/Codex skill ships as — instead of one JSON file per record. The point is portability: a `SKILL.md` copied verbatim from `.claude/skills/` (or any other standard agent) drops straight into the store's directory and reads back correctly.
  
  `@cogenta/agents`: `parseSkillFile` (`skills/frontmatter.ts`) no longer requires a `version` field — a real Claude Code/Codex skill only ever carries `name` and `description`, and requiring a third field it doesn't have refused the exact copy-paste this task exists to support. `SkillMetadata.version` becomes optional (`file-store.ts`'s marketplace registry, which does need one to compare installed-vs-available, still writes it — this only relaxes what a skill *file* is allowed to omit). New `renderSkillFile`, the inverse of `parseSkillFile`, now exported alongside it. `AgentSkillStore`'s own contract (`list`/`get`/`create`/`update`/`remove`, and the shape of `AgentSkillInput`/`AgentSkillPatch`) is unchanged; `AgentSkill` gains a `content` field — the exact `SKILL.md` text the record renders to, always the canonical rendering of the structured fields, never a second independently-edited copy. The `enabledByDefault`/`builtin`/`createdAt`/`updatedAt` bookkeeping a portable `SKILL.md` has no room for lives in a sidecar `.meta.json` next to `SKILL.md`, deliberately kept out of the frontmatter — folding it in would leave every skill this store touches carrying Cogenta-only keys forever, defeating the point of the migration. A `SKILL.md` dropped into the store's directory with no sidecar reads fine, with sensible defaults, rather than failing.
  
  `@cogenta/api`: `/api/agent-skills`'s `POST`/`PATCH` now take `{ content: string }` (a raw `SKILL.md`) instead of separate `name`/`description`/`instructions` fields — parsed server-side with the same `parseSkillFile`, so a malformed submission fails with the same `SKILL_DEFINITION_INVALID` a file-based store would raise (newly mapped to HTTP 400 in `statusFor`). Every response now also carries `content`. **Breaking wire change** for any caller of this admin-only route (the admin app is the only one, and is updated in this same change).
  
  `@cogenta/cli`: no interface change — `agent-runtime.ts`'s use of `createFileAgentSkillStore`/`ensureBuiltinAgentSkills` is unaffected, since `AgentSkillStore`'s own contract did not change; called out here only because the on-disk format of a site's `.cogenta/agents-runtime/skills/` directory changes on next write (existing sites keep working — nothing migrates old `<id>.json` records automatically, since none exist yet on any real site this project has shipped to).
  
  `@cogenta/plugins`: `createSkillRegistry`'s marketplace submission handler (`registries/skills.ts`) now records a submission with no `version` field (a real Claude Code/Codex `SKILL.md`) as `skillVersion: null` instead of failing to compile against the now-optional `SkillMetadata.version` — no behaviour change for a submission that does carry one.
- 562c9c1: Add the "Apparence" admin screen (fiche 14) — the CMS's most-differentiating
  feature, AI skin generation, was previously exposed only through the CLI.
  
  - `@cogenta/render` gains `mergeSkinTokens` (`SkinTokenOverrides`): overlays a
    partial token tree onto a complete base skin, group by group, key by key.
  - `@cogenta/schema` gains `createThemeStore`/`ensureThemeTable` — one row of
    theme overrides (a partial token overlay, additional CSS, and four identity
    media references), the database half of the two-source-of-truth design
    task 0 settles on: `theme.tokens.json` stays the versioned file default,
    the database holds what an `admin` changed from the admin screen.
  - `@cogenta/plugins`'s `SkinGalleryEntry` now carries the accepted skin's real
    `tokens` (`null` for a rejected entry) — needed to render a swatch or apply
    a gallery skin, previously only metadata.
  - `@cogenta/api` gains `createThemeRouter` (`GET/PUT/DELETE /api/theme[/overrides]`,
    `GET /api/theme/skins`, `POST /api/theme/skins/:id/apply`,
    `POST /api/theme/generate`, `POST /api/theme/export`), plus the
    `SKIN_*`/`THEME_*` error-code → HTTP-status mappings it needs.
  - `@cogenta/cli` wires it all into `cogenta serve`/`dev`: `resolveStyles()`
    recomputes the served stylesheet on every request (file tokens merged with
    saved overrides plus additional CSS), which is what makes a saved change
    visible on the very next page view instead of only after a restart — the
    "hot swap" contract D already promised for the file alone. A new
    `POST /api/theme/preview` route renders the real home page with a candidate
    overlay nobody has saved yet, the same iframe-on-the-real-render decision
    L16 made for the page builder. Exporting the merged tokens back into
    `theme.tokens.json` is gated to `cogenta dev` only, mirroring the
    ADR-0010 rule L19's site-plan applier already uses for the schema file.
  
  R2 verified: without an LLM provider, `GET /api/theme` reports
  `aiAvailable: false` and the admin's AI section does not render at all — no
  error, no dead link. R6 verified: an AI-generated candidate or a chosen
  gallery skin is never applied automatically; a save is always a separate,
  explicit action.
- 6e5df34: Fiche 29 — the marketplace gains a real "installed extensions" screen: what
  runs, in which version, with which permissions, and how it's been behaving.
  
  **Breaking, in the pre-alpha sense already established for this project (no
  package has ever used `major`, and one would jump straight to `1.0.0`,
  contradicting "pre-alpha"; the breaking shape is called out here instead):**
  `@cogenta/plugins`' `MarketplaceInstallRecord` gains a required `enabled`
  field, and `MarketplacePreview` gains required `engineCompatible`,
  `latestVersion` and `source` fields — anyone constructing these shapes by
  hand (a test double, a custom `MarketplaceInstaller` implementation) needs
  those fields too. `MarketplaceInstaller` gains two new required methods,
  `activate`/`deactivate`, and `uninstall`'s signature grows an optional
  `{ removeData?: boolean }` second argument. `@cogenta/api`'s
  `marketplace-router.ts` mirrors the same shapes structurally, as it always
  has.
  
  New, additive:
  
  - `@cogenta/plugins`: `createPluginUsageStore` (`permissions/usage.ts`) —
    accumulates real per-run duration, call count, and outcome (ok / error /
    timeout / memory / crash) per plugin, fed by `runPlugin` when given a
    `usageStore` option. `IsolatedRunResult` gains a real, always-present
    `durationMs`. `PluginGrantStore` gains `revokeAll`. The marketplace
    installer gains a manual `enabled` toggle (`activate`/`deactivate`,
    independent of `PluginDisableStore`'s automatic timeout/memory/crash
    disable), an `engineVersion` option that refuses an incompatible install
    or update with the new `MARKETPLACE_ENGINE_INCOMPATIBLE` code (only once a
    caller actually configures a real Cogenta version — the placeholder
    default never fabricates a refusal), and `uninstall(id, { removeData:
    true })`, which also revokes grants and clears the disable/usage records.
    `MarketplaceCatalogEntry` gains an optional `author`, and
    `MarketplaceChangelogEntry` an optional `releasedAt`.
  - `@cogenta/api`: `GET /api/marketplace/installed` (capabilities, disabled
    state, usage, update availability, per item), `GET /api/marketplace/updates`
    and `POST /api/marketplace/updates/apply` (grouped update that always
    skips — never silently applies — anything that would widen permissions),
    `POST /api/marketplace/items/{id}/activate` and `.../deactivate`,
    `POST .../uninstall` now accepts `{ removeData: boolean }` in its body.
  - `@cogenta/core`: new `MARKETPLACE_ENGINE_INCOMPATIBLE` error code, mapped
    to a `422` in `@cogenta/api`'s `statusFor`.
  
  Honest limitation, not an oversight: nothing in this repository actually
  calls `runPlugin` yet (no live `AgentRegistry` exists anywhere, the same
  R2-honest gap already noted since L5) — the new usage store is real, tested
  end to end, and wired into `cogenta serve`, but stays empty on a real
  deployment until a real plugin-execution pipeline lands. The installed
  extensions screen says "never run yet" rather than inventing a number.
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

### Patch Changes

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
- Updated dependencies [7a59646]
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
- Updated dependencies [a15b1ae]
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
- Updated dependencies [86fc9cf]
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
  - @cogenta/render@0.2.0

## 0.2.0

### Minor Changes

- [`174b521`](https://github.com/cogenta-cms/cogenta/commit/174b521e9bca3b783e06ac8aa3dff6e0ded58aa5) Thanks [@georgesmomo](https://github.com/georgesmomo)! - L17 tasks 1-4: a local/embedded marketplace catalog with one-click install,
  scoped deliberately without a real remote registry service — L13 task 8 (API
  keys), which the lot names as the dependency for a distant marketplace, was
  never built in this repository.
  
  `@cogenta/plugins` gains `createMarketplaceCatalog` (an in-memory, searchable,
  category-filterable directory the caller assembles — not a fetch to any
  external host) and `createMarketplaceInstaller`, plus `loadMarketplacePlugin`:
  a stricter sibling of `loadPlugin` that treats every reference as
  `registry`-trust unconditionally, so a marketplace item never takes the
  `local`/dev-mode shortcut that would otherwise skip signature verification for
  a catalog entry that happens to point at a local directory.
  
  **The one line the whole task hinges on**: `MarketplaceInstaller.install`
  always calls `loadMarketplacePlugin`, which always verifies signature against
  the trusted registry keys — there is no parameter anywhere in this path that
  can skip that call, and a missing or invalid signature throws before anything
  is persisted. Only `kind: 'plugin'` installs for now (`MARKETPLACE_KIND_UNSUPPORTED`
  otherwise) — themes/skins/skills keep using their own existing registries
  (`createThemeRegistry`/`createSkinGallery`/`createSkillRegistry`).
  
  `MarketplaceInstaller.update` re-verifies the signature of the new reference,
  computes newly-declared capabilities against the plugin's existing grants
  (`detectCapabilitiesNeedingApproval`, unchanged from L7), and refuses
  (`MARKETPLACE_UPDATE_REQUIRES_APPROVAL`) unless the caller explicitly passes
  `confirmPendingPermissions: true` — and even then, no capability is
  auto-granted; `PluginGrantStore.grant` stays a separate, explicit step.
  
  `@cogenta/api` gains `createMarketplaceRouter` (`/api/marketplace/items`,
  admin-only, structurally typed against `@cogenta/plugins` rather than
  depending on it at runtime) with list/detail/install/update/uninstall routes.
  The detail route reuses `describeCapability` (L7 task 7) so a plugin's
  requested capabilities read in plain language, the same sentences the
  existing permission-review screen already renders.
  
  `@cogenta/core` gains the error codes this needs:
  `MARKETPLACE_ITEM_NOT_FOUND`, `MARKETPLACE_KIND_UNSUPPORTED`,
  `MARKETPLACE_ALREADY_INSTALLED`, `MARKETPLACE_NOT_INSTALLED`,
  `MARKETPLACE_UPDATE_REQUIRES_APPROVAL` — and `PLUGIN_SIGNATURE_MISSING`/
  `PLUGIN_SIGNATURE_INVALID`/`PLUGIN_SOURCE_NOT_FOUND`/`PLUGIN_MANIFEST_INVALID`
  (existing L7 codes, never before mapped to an HTTP status because no REST
  route threw them until now) gain entries in `statusFor` (422/404/422).
  
  **Not done, by explicit scope cut under a hard deadline**: `cogenta serve`
  does not yet mount this router, so the catalog/installer above are complete,
  independently tested, and ready to wire, but not yet reachable over HTTP from
  a running site — the same honest gap the codebase already tolerates elsewhere
  (`cogenta build`/`deploy`/`theme`, L9 task 9) rather than a stub. Bundled
  updates across multiple items and the commercial (paid extension) track named
  in the lot doc are both out of scope for this pass.

### Patch Changes

- Updated dependencies [[`d72b40f`](https://github.com/cogenta-cms/cogenta/commit/d72b40f64ab5b98985a22d9daae34796a4638f45), [`4eda357`](https://github.com/cogenta-cms/cogenta/commit/4eda35754f55484e12028707e4f54aaaccc188d2), [`206b4cd`](https://github.com/cogenta-cms/cogenta/commit/206b4cd12df7d3a2a5831029b5f0ef726e7fd84d), [`03d1327`](https://github.com/cogenta-cms/cogenta/commit/03d13277224c5abd011d15e19c8f9ec67ef40c27), [`174b521`](https://github.com/cogenta-cms/cogenta/commit/174b521e9bca3b783e06ac8aa3dff6e0ded58aa5), [`b37e51c`](https://github.com/cogenta-cms/cogenta/commit/b37e51cea79fc8d3070d5c741a8415192985d9ff)]:
  - @cogenta/core@0.4.0
  - @cogenta/agents@0.2.1
  - @cogenta/render@0.1.4

## 0.1.3

### Patch Changes

- Updated dependencies [[`552645e`](https://github.com/cogenta-cms/cogenta/commit/552645e039b8c8c4f5340d065ea2f4a552950815), [`8b561d1`](https://github.com/cogenta-cms/cogenta/commit/8b561d1ba735eb2b42c27725f67faf64e53866e5), [`182ef48`](https://github.com/cogenta-cms/cogenta/commit/182ef48d97e2757e7b1404dc407327f53ed377dd), [`6ad0f3a`](https://github.com/cogenta-cms/cogenta/commit/6ad0f3a495176169fe95f4955dfef30a6af376fd), [`755201d`](https://github.com/cogenta-cms/cogenta/commit/755201d55fd8c04ba2794a03797696769b59f6cc), [`551a06c`](https://github.com/cogenta-cms/cogenta/commit/551a06c2e58bb4119618e5502dfcae4bb024b7d4), [`809baee`](https://github.com/cogenta-cms/cogenta/commit/809baee0b47e48aea06235a97c0da29c7ba4b06c), [`87bae8d`](https://github.com/cogenta-cms/cogenta/commit/87bae8dd4cc08261f3d5ba83947fa2ad77b0b826), [`ca71b3b`](https://github.com/cogenta-cms/cogenta/commit/ca71b3bbd5d5d7371923d0521444fc94a525de06), [`a332e41`](https://github.com/cogenta-cms/cogenta/commit/a332e416bfe08a226756451624b6344e7c6b7516), [`1f1e8b2`](https://github.com/cogenta-cms/cogenta/commit/1f1e8b24385750995bb2af90a8d94478d44bdcdc), [`ade7b38`](https://github.com/cogenta-cms/cogenta/commit/ade7b3807fd273e56bcbe7499eb83374a592d35f)]:
  - @cogenta/core@0.3.0
  - @cogenta/agents@0.2.0
  - @cogenta/render@0.1.3

## 0.1.2

### Patch Changes

- Updated dependencies [[`fd0a52e`](https://github.com/cogenta-cms/cogenta/commit/fd0a52e155d802b102ac9012b3ed2d650b271c3f), [`4c95475`](https://github.com/cogenta-cms/cogenta/commit/4c9547543ec9a4464d8c9a05d1967dd15b7953aa)]:
  - @cogenta/core@0.2.0
  - @cogenta/agents@0.1.2
  - @cogenta/render@0.1.2

## 0.1.0

### Minor Changes

- [`e8692eb`](https://github.com/cogenta-cms/cogenta/commit/e8692eba9f47a7a7eee176058f4638abec71dce0) Thanks [@georgesmomo](https://github.com/georgesmomo)! - L7 task 4: the real, capability-gated SDK a sandboxed plugin actually calls.
  A small starter set — `content.read`, `http.fetch:<domain>`,
  `storage.read:<prefix>`/`storage.write:<prefix>` — each backed by a real
  host-side handler (`packages/plugins/src/host/capabilities.ts`) reached
  through a real bidirectional RPC extension of task 3's message protocol
  (`sdk-call`/`sdk-result`/`sdk-error`).
  
  Every handler re-verifies the SPECIFIC request (the exact requested domain,
  the exact storage key) against the SPECIFIC granted capability parameter —
  never just "was this capability name granted at all." A plugin granted
  `http.fetch:api.example.com` cannot use its own SDK method to reach a
  different domain; a plugin granted `storage.write:plugins/<name>` cannot
  escape that prefix, including via `../` traversal.
  
  "Une méthode non accordée est absente de l'objet SDK, pas seulement
  refusée" (explicit acceptance criterion) is enforced structurally: the
  guest-side sandbox (`packages/plugins/src/guest/sandbox-entry.mjs`) only
  ever assigns a method key onto the `sdk` object for a capability actually
  present in the granted list — a non-granted method is a genuinely missing
  object key, not a present function that throws.
  
  One new `@cogenta/core` error code: `PLUGIN_CAPABILITY_REFUSED`.

- [`4ba88c1`](https://github.com/cogenta-cms/cogenta/commit/4ba88c10d9b1e0ba02107f7ba3cd6f56cfedaac5) Thanks [@georgesmomo](https://github.com/georgesmomo)! - `loadPlugin` (L7 task 2): resolves a plugin reference (a local path or a
  registry package name — mirroring `@cogenta/core`'s `cogenta.config.mjs`
  loading convention exactly, `plugin.manifest.{ts,mts,js,mjs}` checked in
  order), loads its manifest via a real dynamic `import()`, re-validates it
  through `definePlugin` (task 1), and reports engine compatibility using a
  new zero-dependency semver-range matcher (`satisfiesRange`, `^`/`~`/exact/
  compound comparator ranges — no `semver` npm dependency, per R9). Executes
  no plugin code beyond importing the manifest module — worker isolation is
  task 3. A git-sourced reference (`git+...`, `github:...`) is recognised and
  refused honestly rather than pretending to clone it. Four new
  `@cogenta/core` error codes: `PLUGIN_SOURCE_NOT_FOUND`,
  `PLUGIN_MANIFEST_FILE_NOT_FOUND`, `PLUGIN_MANIFEST_LOAD_FAILED`,
  `PLUGIN_MANIFEST_EXPORT_INVALID`.

- [`835fe81`](https://github.com/cogenta-cms/cogenta/commit/835fe81bad7678bb8f9c68c98dba2767c07f67ba) Thanks [@georgesmomo](https://github.com/georgesmomo)! - New package: `@cogenta/plugins`. `definePlugin` — the plugin manifest schema
  and validator (L7 task 1). Every hard-refusal rule the lot specifies is
  enforced: `http.fetch` without an explicit domain (or with `*`) is refused,
  a `storage.read`/`storage.write` capability outside the plugin's own
  `plugins/<name>/` prefix is refused, an unknown capability name is refused,
  and a block provision without a `fallback` is refused. The capability
  vocabulary is grounded in contract C's frozen tool-permission taxonomy
  (`content.*`, `media.*`, `http.fetch`, `channel.send`, …) rather than a
  parallel invention, plus `storage.read`/`storage.write` for plugins' own
  prefix-confined storage. Every validation issue is reported at once, same
  reasoning as `@cogenta/schema`'s `schemaError`.

- [`b45ee25`](https://github.com/cogenta-cms/cogenta/commit/b45ee25b22687adbb1364017d9b09492edf645ff) Thanks [@georgesmomo](https://github.com/georgesmomo)! - L7 task 5: "Traduction capacités → objet SDK, avec absence des méthodes non
  accordées" — the real permission-grant data layer task 4's `buildSdk` was
  missing, and the mechanism that makes plugin updates safe.
  
  `PluginGrantStore` (`packages/plugins/src/permissions/grants.ts`) persists
  per-`(pluginName, exactCapabilityString)` approvals — `http.fetch:api.exemple.com`
  being granted never implicitly covers `http.fetch:evil.com`, even though
  both share the bare name `http.fetch`, because grants are keyed to the exact
  string, not the bare capability name.
  
  `resolveGrantedCapabilities(manifest, grants)` is the real translation the
  task title names: the intersection of what a manifest currently declares and
  what has actually been approved. A stale grant for a capability the current
  manifest no longer declares never leaks through; a declared-but-unapproved
  capability is never included.
  
  "Une nouvelle version demandant plus de permissions ne doit jamais
  s'installer automatiquement" (a named pitfall) falls out of that
  intersection by construction — a newly-declared capability has no matching
  grant row yet, so it is silently absent from the resolved list (and
  therefore from the SDK, per task 4's "absent, not refused" property) until
  someone calls `grant()` for it. `detectCapabilitiesNeedingApproval` makes
  that "needs fresh approval" set an explicit, testable value a future
  permission screen (task 7) can read.
  
  `runPlugin(manifest, code, grants, options)` is the new real entry point in
  `packages/plugins/src/host/worker-runner.ts` — it computes
  `grantedCapabilities` itself via `resolveGrantedCapabilities` rather than
  accepting an externally-decided list, closing the placeholder task 4 left
  open.

- [`765b588`](https://github.com/cogenta-cms/cogenta/commit/765b588ae2aa899d6496da26c22dc0af3e572185) Thanks [@georgesmomo](https://github.com/georgesmomo)! - L7 task 8: "Révision et révocation de permissions après installation."
  
  `@cogenta/plugins` gains `listGrantedCapabilities`/`revokeCapability`/
  `describePendingApproval` (`permissions/review.ts`) — real post-install
  review functions assembled entirely from task 5's `PluginGrantStore`/
  `resolveGrantedCapabilities`/`detectCapabilitiesNeedingApproval` and task
  7's `describeCapability`, no new persistence or translation logic.
  `revokeCapability` proves the end-to-end property that matters: after
  revocation, `resolveGrantedCapabilities` genuinely excludes the capability
  (the SDK method becomes absent again, not merely "marked revoked").
  
  `@cogenta/admin` gains `PluginGrantedPermissions` — the already-installed
  counterpart to task 7's install-time `PluginPermissionReview`, listing
  current grants with a real revoke action per item, plus a clearly
  separated "new permissions requested" section (reusing
  `PluginPermissionReview` itself) when a plugin update declares a
  capability beyond what's already granted. No live plugin-list screen
  exists yet (tasks 12/13) — this is the real, tested, prop-driven
  component that screen will render.

- [`9bf5e7b`](https://github.com/cogenta-cms/cogenta/commit/9bf5e7b08ae414f1ced40ebbd0ad77143ac88102) Thanks [@georgesmomo](https://github.com/georgesmomo)! - L7 task 7 — "Écran de permissions en langage clair."
  
  - `describeCapability` (`@cogenta/plugins`) translates every capability in
    the frozen vocabulary (`PLUGIN_CAPABILITY_NAMES`) into a plain-language
    French sentence plus a `low`/`medium`/`high` risk level and category —
    never a raw technical identifier. Bypass-review or destructive
    capabilities (`content.publish`, `content.delete`, `site.config_write`,
    `deploy.trigger`, `agent.delegate`, `memory.write`) are `high` risk. A
    capability outside the known vocabulary throws rather than falling back
    to a generic, identifier-adjacent sentence. Proven by a real test that
    mechanically checks every real vocabulary entry's sentence for raw
    fragment leaks (`content.`, `http.fetch:`, `_draft`, etc.), not just the
    lot doc's two literal examples.
  - `PluginPermissionReview` (`@cogenta/admin`) is a purely presentational,
    prop-driven component rendering already-translated capability
    descriptions — no hard dependency on `@cogenta/plugins`' types (mirrors
    this app's established pattern of local, structural types for backend
    data, e.g. `content-client.ts`'s `ContentBlock`). The per-item checklist
    is the default, prominent path; "approve all without reading" exists as a
    secondary action, never primary — "l'installation sans lecture est
    possible, mais on ne la facilite pas." A checked high-risk item requires
    an explicit second confirmation before it can be approved. No install
    flow is wired to this component yet (no live plugin registry exists
    anywhere in this codebase) — it renders whatever items it's given.
  - Task 5's `PluginGrantStore.revoke` already covers task 8's data-layer
    need ("révisables après installation, et révocables") — this screen's
    translation layer is designed to be reused by that later review screen
    directly, not rebuilt.

- [`71a3b7f`](https://github.com/cogenta-cms/cogenta/commit/71a3b7f34faee420bc850f3666188de5a3362204) Thanks [@georgesmomo](https://github.com/georgesmomo)! - `@cogenta/plugins` gains the plugins registry (`createPluginRegistry`,
  `packages/plugins/src/registries/plugins.ts`), the fourth and last of the
  registries named in the lot's own "## Registres" table — and the only one
  requiring all three named gates at once: "Signature, manifeste, revue."
  
  - **Signature** — checked first, against the raw, not-yet-validated
    manifest content, reusing task 9/12's generalized Ed25519 primitive
    (`verifyContentAgainstTrustedKeys`) exactly. A missing or untrusted-key
    signature is refused before any structural inspection runs, so an
    attacker without a valid signature can never use manifest-validation
    error messages to probe this registry's rules.
  - **Manifeste** — task 1's real `definePlugin`, called unchanged: the same
    four hard refusals (unscoped `http.fetch`, storage outside the plugin's
    own prefix, unknown capability, block without `fallback`) and every
    structural rule apply exactly as they would to a manifest loaded from
    disk. No manifest rule was re-implemented.
  - **Revue** — a submission clearing both automatic gates reaches `pending`,
    mirroring the skills registry's (task 11) two-step state machine and its
    exact `{ok:false, reason:'already_decided', entry}` discriminated result
    for a repeated review. Plugins execute code — the one property that
    makes this the only registry with no automatic-only path anywhere in it.
  - Registry entries are bookkeeping-only in this pass: an `accepted` entry
    does not automatically become loadable via `loadPlugin`/`runPlugin`.
    No real plugin registry service/HTTP endpoint exists anywhere yet (same
    honest pre-alpha scoping every signing/registry task in this lot has
    kept) — `loadPlugin` resolves from a local path or a package name, not
    from a submitted-content blob, so wiring "accepted → installable" is a
    real, separate integration task for whenever a registry service exists,
    not silently assumed here.
  - Persisted via `ensureRegistryTables`, extended a fourth time with the
    identical `create table if not exists` pattern — no new table-creation
    abstraction, per the reasoning already recorded at tasks 10-12.
  
  No new `@cogenta/core` error codes — this registry reuses `PLUGIN_MANIFEST_INVALID` (task 1) and `PLUGIN_SIGNATURE_MISSING`/`PLUGIN_SIGNATURE_INVALID` (task 9) as-is.

- [`3184163`](https://github.com/cogenta-cms/cogenta/commit/318416355a83d88828786344e1ff80e1b113c564) Thanks [@georgesmomo](https://github.com/georgesmomo)! - `runPlugin` (L7 task 6) now enforces the lot's own words in full: "un plugin
  qui dépasse son temps ou sa mémoire est tué et désactivé, avec alerte. Il ne
  peut pas faire tomber le CMS."
  
  - A worker failure is now classified (`IsolatedRunResult.reason`:
    `'timeout' | 'memory' | 'crash'`) — `'memory'` is detected from Node's
    real `resourceLimits` heap-violation error message, `'timeout'` from the
    existing kill switch, everything else is `'crash'`.
  - Only a `'timeout'` or `'memory'` violation disables the plugin — an
    ordinary thrown error never does. Disablement is real and persisted
    (`createPluginDisableStore`, `cogenta_plugin_disabled` table, mirroring
    `cogenta_plugin_grants`'s `ensurePluginTables` pattern). `runPlugin` now
    requires a `disableStore` and refuses (`PLUGIN_DISABLED`, a new
    `@cogenta/core` error code) to even spawn a worker for an already-disabled
    plugin — checked before every run, not just after a violation.
  - The "avec alerte" half is a structural callback (`onPluginDisabled`), not
    a hard dependency on `@cogenta/channels` or any specific transport —
    wiring a disablement to a real notification is an integration decision
    for whatever assembles a site.
  - Proven by real, worker-based tests: a genuine heap-exhaustion fixture
    trips the real `resourceLimits` ceiling and is classified `'memory'`; the
    host process is proven to survive and remain usable (a follow-up run
    succeeds immediately after either violation type); a disabled plugin's
    next run attempt is refused before a worker is spawned; a human can
    re-enable a disabled plugin.

- [`1f2eecc`](https://github.com/cogenta-cms/cogenta/commit/1f2eecc754286c9e140511634b465a6536f99f25) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Adds L7 task 9: real signature verification for registry-sourced plugins,
  per "## Signature" (docs/lots/L7-extensibilite.md): "Une signature invalide
  bloque, sans possibilité de passer outre depuis l'interface."
  
  - `packages/plugins/src/signing/` — real Ed25519 signing/verification via
    `node:crypto` (no new dependency): `generateSigningKeyPair`, `signManifest`
    (signs a deterministic, sorted-key canonicalization of the manifest),
    `verifyManifestSignature`/`verifyPluginSignature` (verifies against any
    of a list of trusted public keys), `readSignatureFile` (a signature travels
    as a sibling `<manifest>.sig` file, never embedded in the manifest shape).
  - `TRUSTED_REGISTRY_PUBLIC_KEYS` starts empty — no real plugin registry
    exists yet (pre-alpha), so every `registry`-source plugin fails
    verification by default rather than trusting a placeholder key.
  - `loadPlugin` (L7 task 2) now calls `resolveSignatureStatus` for every
    resolution: a `registry`-source plugin with a missing or invalid signature
    is hard-refused (`PLUGIN_SIGNATURE_MISSING`/`PLUGIN_SIGNATURE_INVALID`)
    before any plugin code is imported — there is no parameter anywhere that
    lets a caller force past this. A `local`/`git`-source plugin is allowed
    unsigned ("mode développement") and now carries a real `devMode: true`
    flag on `ResolvedPlugin` (plus `signatureVerified: boolean`) for a future
    admin banner to render as the lot's "avertissement permanent."
  
  Two new `@cogenta/core` error codes: `PLUGIN_SIGNATURE_MISSING`,
  `PLUGIN_SIGNATURE_INVALID`.

- [`6ef204b`](https://github.com/cogenta-cms/cogenta/commit/6ef204b9abdc035673f58c6b23511184c0025bef) Thanks [@georgesmomo](https://github.com/georgesmomo)! - `@cogenta/plugins` gains a skills registry (`createSkillRegistry`,
  `packages/plugins/src/registries/skills.ts`), the second of the four
  registries named in the lot's own "## Registres" table — and the first with
  a genuinely different gate from the skins gallery (L7 task 10): "Revue de
  contenu" (content review), not automatic-only validation.
  
  - Reuses `@cogenta/agents`'s real `parseSkillFile` (new workspace
    dependency) as a necessary-but-not-sufficient automatic pre-check: a
    submission that doesn't even parse as a valid skill file is rejected
    immediately, with the real parse error, and never reaches `pending`.
    A submission that DOES parse still requires a real human decision
    (`review(id, 'accept' | 'reject', reviewerUserId, notes?)`) before it can
    be listed — unlike skins, there is no fully-automatic accept path.
  - Re-reviewing an already-decided submission returns a discriminated
    `{ok:false, reason:'already_decided', entry}` result carrying the prior
    decision rather than a raw error or a silent overwrite.
  - Persisted via `ensureRegistryTables` (extended, same `create table if not
    exists` pattern as the skins gallery — one migration-free function now
    owns both registry tables).
  - A shared `Registry<T>` abstraction was deliberately not built: the two
    registries' state machines are genuinely different shapes (skins: single
    automatic verdict; skills: automatic pre-check then a separate human
    decision), and forcing them into one generic type would cost more
    clarity than the small amount of duplicated submit/list/get shape saves.
    Revisit once the themes/plugins registries (tasks 12-13) exist.

- [`4cdac7b`](https://github.com/cogenta-cms/cogenta/commit/4cdac7b14fda33d071d68bd9780be33df974700e) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Adds the skin gallery registry (L7 task 10): `createSkinGallery` submits a
  candidate token JSON, runs it through `@cogenta/render`'s real `validateSkin`
  (reused wholesale, not reimplemented) and stores the outcome — `accepted` or
  `rejected` with the specific real failure code and reason — with no
  pending/human-reviewed state, matching the lot's "sans revue humaine"
  requirement for this one registry kind. `listAccepted`/`get` read back
  gallery entries. `@cogenta/plugins` gains a real dependency on
  `@cogenta/render`.

- [`5f61177`](https://github.com/cogenta-cms/cogenta/commit/5f61177cc4f4accc736a494d6e72f25b84641a51) Thanks [@georgesmomo](https://github.com/georgesmomo)! - `@cogenta/plugins` gains a themes registry (`createThemeRegistry`,
  `packages/plugins/src/registries/themes.ts`), the third of the four
  registries named in the lot's own "## Registres" table: "Signature, contrat
  vérifié" — a real, automatic-only two-gate decision, structurally different
  from both prior registries (skins: single automatic verdict, no signature;
  skills: automatic pre-check then a separate human decision).
  
  - **Signature** — task 9's Ed25519 primitive, generalized: `signManifest`/
    `verifyManifestSignature`/`verifyPluginSignature` are now thin wrappers
    over new generic `signContent`/`verifyContentSignature`/
    `verifyContentAgainstTrustedKeys` functions operating on any canonicalizable
    content, not just a `PluginManifest`. Checked first — an unsigned or
    untrusted-key theme is refused before any contract inspection runs.
  - **Contrat vérifié** — reuses `@cogenta/render`'s real, already-built
    contract D install check wholesale: `parseThemeManifest` (manifest
    structure), `verifyTheme` (every vocabulary block declared in
    `implements`, no forbidden import anywhere in the theme's real source
    tree — a submission now carries a real filesystem root, since this check
    scans real files, not inline JSON), and `validateSkin` on the theme's
    default `tokens.json` (same reuse `createSkinGallery`, L7 task 10,
    already established). No new contract logic was written — contract D
    already specified more than just the token schema (manifest shape,
    `implements` coverage, forbidden imports), and all of it was already real
    and tested in `@cogenta/render`, just never reused from `@cogenta/plugins`
    until now.
  - Persisted via `ensureRegistryTables` (extended a third time, same
    `create table if not exists` pattern). Final call on the shared
    `Registry<T>` abstraction question (raised, deferred, at each of tasks
    10/11): still not built — with three real, concrete instances now in
    hand, the honest finding is that the three registries' gates are
    genuinely different shapes (single automatic verdict / automatic-precheck
    + human review / signature + contract), so a generic wrapper would either
    leak into passing raw column lists (no real abstraction) or force
    dissimilar state machines into one shape. The real shared primitives
    (`identifier`/`sql`/`createIndexIfMissing`, and now the generalized
    signing functions) already are extracted; the remaining duplication
    (eight-line table declarations) is cheaper than a parameterised builder.
  
  One new `@cogenta/core` error code: `THEME_SIGNATURE_INVALID`.

- [`81b1514`](https://github.com/cogenta-cms/cogenta/commit/81b1514e64282eeb5d6a37930f04f0a956e35f6f) Thanks [@georgesmomo](https://github.com/georgesmomo)! - `runIsolated`/`runIsolatedOrThrow` (L7 task 3) — the real worker isolation
  boundary "tout plugin tiers s'exécute dans un worker séparé" requires.
  Combines `node:worker_threads` (spawned with `env: {}` so secrets and the
  host environment are never passed in, plus bounded `resourceLimits`) with a
  `node:vm` sandbox inside the worker whose global object has no `process`,
  no `require`, no `fetch`, and no dynamic `import()` (no
  `importModuleDynamically` callback is registered, and `codeGeneration:
  {strings: false}` blocks `eval`/`new Function` escape techniques). A
  timeout-based kill switch terminates a runaway worker. Four real, isolated
  hostile-code tests prove `fs`, undeclared network access, `process`, and a
  host-held secret are all unreachable from inside the sandbox — the lot's
  own explicit acceptance criteria. Measured isolation overhead (~46ms per
  call, one fresh Worker per call, no pooling) is documented. This task
  deliberately does not build the capability-gated SDK object (task 4/5) or
  the full resource-limit-and-disable policy (task 6) — only the isolation
  primitive those tasks build on.

### Patch Changes

- Updated dependencies [[`f323580`](https://github.com/cogenta-cms/cogenta/commit/f3235809422e16a4e9d34f16e1171d2ebcfaf01a), [`ea82de1`](https://github.com/cogenta-cms/cogenta/commit/ea82de10eba12d520e586b69e1bce733339da26d), [`bcf646e`](https://github.com/cogenta-cms/cogenta/commit/bcf646edfd9810a977161075e639bce760b91864), [`8ae3456`](https://github.com/cogenta-cms/cogenta/commit/8ae3456d346ee2e169fceaa45c3cbaef1df01982), [`0877503`](https://github.com/cogenta-cms/cogenta/commit/0877503bf4a999543d51ce6dda2126471a4852c0), [`dc674b2`](https://github.com/cogenta-cms/cogenta/commit/dc674b2dc8a375b8ace5881a3fb8601855888500), [`b18a02c`](https://github.com/cogenta-cms/cogenta/commit/b18a02c3f5638520794db83bd1adfdb246a4f839), [`6f0b7bd`](https://github.com/cogenta-cms/cogenta/commit/6f0b7bdd457ba8d81e0aa18d0bde9b583bf810af), [`f870177`](https://github.com/cogenta-cms/cogenta/commit/f8701772440a4b3a7d0726b0836b94b7c1b57344), [`fd5ada9`](https://github.com/cogenta-cms/cogenta/commit/fd5ada927327946603a05349c2f87686ef8f003c), [`22bb5b2`](https://github.com/cogenta-cms/cogenta/commit/22bb5b2903b35c79d80a7df0bb99bead1533ba55), [`50d3b40`](https://github.com/cogenta-cms/cogenta/commit/50d3b4041fb5392502711c2bf20f4ec92d2ce76d), [`27e32b5`](https://github.com/cogenta-cms/cogenta/commit/27e32b52ed11e97969e2b319b2e74345bbc1f213), [`962073f`](https://github.com/cogenta-cms/cogenta/commit/962073f3aa5e56e68869c7d14a4b2937e506cfbd), [`59aced9`](https://github.com/cogenta-cms/cogenta/commit/59aced90e97d3aa2a98ab5e7aa067f50e2ceb611), [`b26dd9f`](https://github.com/cogenta-cms/cogenta/commit/b26dd9f636095b126ceb78e69bda50f7f5f8cb52), [`f52f97f`](https://github.com/cogenta-cms/cogenta/commit/f52f97ff8c553ab44f715b55f37ac726ea335160), [`39b6d33`](https://github.com/cogenta-cms/cogenta/commit/39b6d339a52ba97a1437167c15910971eee02383), [`67d188f`](https://github.com/cogenta-cms/cogenta/commit/67d188fb8d3cc7525299f462b2308e9e24e3c12f), [`6322731`](https://github.com/cogenta-cms/cogenta/commit/632273109648e850e415bb179bea6e5ea027c500), [`4921407`](https://github.com/cogenta-cms/cogenta/commit/4921407b4dbd283bdd76cf74d288a79c2ebcab64), [`7d9ed38`](https://github.com/cogenta-cms/cogenta/commit/7d9ed3878de61d54e58a4aa027c72447c118761c), [`046ffa8`](https://github.com/cogenta-cms/cogenta/commit/046ffa85769066150a0d0e8443d0d257ef72239c), [`d10724c`](https://github.com/cogenta-cms/cogenta/commit/d10724cb238399bf7203fff0bc151a832c555ad4), [`a958ee1`](https://github.com/cogenta-cms/cogenta/commit/a958ee12cee1130effb97e95d58fda219e153a4c), [`39fc7a4`](https://github.com/cogenta-cms/cogenta/commit/39fc7a4d490f0a1683ef69dd5495e0ff6494ca72), [`1c5efd2`](https://github.com/cogenta-cms/cogenta/commit/1c5efd24572d6295e5e21f476637adf8ebc92819), [`2a044a1`](https://github.com/cogenta-cms/cogenta/commit/2a044a1689f98a25258b6f45d9baf0b325194c95), [`5ae4e24`](https://github.com/cogenta-cms/cogenta/commit/5ae4e24e59cf807ef7aca5839623fd8a24798435), [`77ff957`](https://github.com/cogenta-cms/cogenta/commit/77ff95771e3fc415d9581e8d51ccae200167703d), [`22ec8de`](https://github.com/cogenta-cms/cogenta/commit/22ec8deec494a2925a943550fcf3c5e1689eb40e), [`3021aa1`](https://github.com/cogenta-cms/cogenta/commit/3021aa1c65d708b1267c662ce925d560f735d7d0), [`b2ecf93`](https://github.com/cogenta-cms/cogenta/commit/b2ecf9310366fcbaf18fbbf2c71bc45fccc577da), [`8d3b27c`](https://github.com/cogenta-cms/cogenta/commit/8d3b27ce2334c7ea6e75182707aa6d6e78688b31), [`ee839be`](https://github.com/cogenta-cms/cogenta/commit/ee839be0c862bea209acd080b6a44bcd41738d5a), [`8d3b27c`](https://github.com/cogenta-cms/cogenta/commit/8d3b27ce2334c7ea6e75182707aa6d6e78688b31), [`40539fc`](https://github.com/cogenta-cms/cogenta/commit/40539fcd48da958dba69f9a32f0b440f868d539f), [`24b1745`](https://github.com/cogenta-cms/cogenta/commit/24b174536c79a7b0f505e1ba4e70d5070fb14f6d), [`e8692eb`](https://github.com/cogenta-cms/cogenta/commit/e8692eba9f47a7a7eee176058f4638abec71dce0), [`3184163`](https://github.com/cogenta-cms/cogenta/commit/318416355a83d88828786344e1ff80e1b113c564), [`1f2eecc`](https://github.com/cogenta-cms/cogenta/commit/1f2eecc754286c9e140511634b465a6536f99f25), [`6ce944f`](https://github.com/cogenta-cms/cogenta/commit/6ce944ffac8e947a979b8dc46a64ee3699b0b402), [`fc13c44`](https://github.com/cogenta-cms/cogenta/commit/fc13c4484c1c01a64b23941622e8308731fd937e), [`f5b0d4c`](https://github.com/cogenta-cms/cogenta/commit/f5b0d4cd8b7a81b36f8c539b38a412b893cb125c), [`1041c9f`](https://github.com/cogenta-cms/cogenta/commit/1041c9fb8c39872350786e5dc5b8a4f84e2b3ff7), [`ed7e7d1`](https://github.com/cogenta-cms/cogenta/commit/ed7e7d1cd73eedff8877c974938b7134bd24ac3b), [`fe1e7b6`](https://github.com/cogenta-cms/cogenta/commit/fe1e7b693d3a5eb8635e783a75863f5613712fb4), [`a609efa`](https://github.com/cogenta-cms/cogenta/commit/a609efa46060a35b048a24e7d03b7bbde414b7a4), [`32dc81a`](https://github.com/cogenta-cms/cogenta/commit/32dc81adac441ecc0b105c4da02e9064ead09b99), [`f0915d5`](https://github.com/cogenta-cms/cogenta/commit/f0915d5b3040512560477cfbb95729a6e69a3f3c), [`269c38b`](https://github.com/cogenta-cms/cogenta/commit/269c38b4df5bae381cadbfa85d5c6fe12353e177), [`ee839be`](https://github.com/cogenta-cms/cogenta/commit/ee839be0c862bea209acd080b6a44bcd41738d5a), [`ee839be`](https://github.com/cogenta-cms/cogenta/commit/ee839be0c862bea209acd080b6a44bcd41738d5a), [`11d592b`](https://github.com/cogenta-cms/cogenta/commit/11d592bbca9cea415c95aa0edb4a85aef8b05174), [`6a84427`](https://github.com/cogenta-cms/cogenta/commit/6a84427da789abdce1f61feeef7c1ff5bc7fb9f5), [`64b43fb`](https://github.com/cogenta-cms/cogenta/commit/64b43fb661784c855c1375dfcf995999198e93d3), [`c93a5f7`](https://github.com/cogenta-cms/cogenta/commit/c93a5f709bce8b380c270a1b4ef31dac86293535), [`1c5efd2`](https://github.com/cogenta-cms/cogenta/commit/1c5efd24572d6295e5e21f476637adf8ebc92819), [`163d88b`](https://github.com/cogenta-cms/cogenta/commit/163d88bc594b457a06e19ce39e4fbe9e4693e4d8), [`73acd6f`](https://github.com/cogenta-cms/cogenta/commit/73acd6f40a6c1904fde717891f04079d930a0e43), [`99aa9b2`](https://github.com/cogenta-cms/cogenta/commit/99aa9b2fb2bbedeacf658b57008a863f6af81d45), [`1c5efd2`](https://github.com/cogenta-cms/cogenta/commit/1c5efd24572d6295e5e21f476637adf8ebc92819), [`696c163`](https://github.com/cogenta-cms/cogenta/commit/696c163c05bb981413e52af74d63dcbcbe72c99e), [`d5896bb`](https://github.com/cogenta-cms/cogenta/commit/d5896bb8bbabb43873e82deb1acfdb818def201b), [`693697e`](https://github.com/cogenta-cms/cogenta/commit/693697ed41174c027c5acaa43abb3a9c0e41bbab), [`ee839be`](https://github.com/cogenta-cms/cogenta/commit/ee839be0c862bea209acd080b6a44bcd41738d5a)]:
  - @cogenta/core@0.1.0
  - @cogenta/agents@0.1.0
  - @cogenta/render@0.1.0
