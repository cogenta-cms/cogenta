# @cogenta/theme-kit

## 0.10.1

### Patch Changes

- [#78](https://github.com/cogenta-cms/cogenta/pull/78) [`b1c2c3a`](https://github.com/cogenta-cms/cogenta/commit/b1c2c3a2e5f9ec07973452140e6f4042ea574954) Thanks [@georgesmomo](https://github.com/georgesmomo)! - A picture placed in rich text now announces the column's width to the browser (`sizes="(min-width: 64rem) 52rem, 100vw"`). Themes give a prose figure the full column rather than the 40rem reading measure, so announcing 40rem made browsers fetch the 640px variant for a picture laid out at 800px or more, and diagrams came out blurred.
- Updated dependencies [[`659bf4b`](https://github.com/cogenta-cms/cogenta/commit/659bf4b37eeeb30ab716e5e544c7d2869239cea4)]:
  - @cogenta/render@0.6.9

## 0.10.0

### Minor Changes

- [#75](https://github.com/cogenta-cms/cogenta/pull/75) [`684cbde`](https://github.com/cogenta-cms/cogenta/commit/684cbdefdd6afdb1d05349af8358c52a7ecc6949) Thanks [@georgesmomo](https://github.com/georgesmomo)! - A site owner now chooses, per taxonomy term, what the term's public page (`/{taxonomy}/{slug}`) shows. Five modes: `entries` (the new default: only the entries filed directly under the term, **no sub-term list**), `subterms`, `entries-and-subterms`, `subtree` (the term's entries plus every descendant's, deduplicated, newest first) and `subtree-and-subterms`. A term with no stored setting behaves as `entries`, so a theme that used to draw the sub-term list under every parent term no longer does until the owner asks for it.
  
  The setting is a host-owned presentation setting kept outside contract A (a term gains no field, `schema@2.5` does not change): `@cogenta/schema` exports `createTermArchiveDisplayStore`, `ensureTermArchiveDisplayTable`, `TERM_ARCHIVE_DISPLAY_MODES` and `assertTermArchiveDisplayMode` (table `cogenta_term_archive_display`, covered by `cogenta backup`/`restore`); `@cogenta/core` adds the `TERM_ARCHIVE_DISPLAY_INVALID` error code. `@cogenta/api`'s taxonomy router gains `GET`/`PUT /{taxonomy}/{id}/archive-display` (read needs `read`, write needs `update` on the taxonomy; deleting a term, with or without `cascade`, forgets its setting) and maps the new code to 400. `cogenta serve` applies the mode to the page, its pagination and `/sitemap.xml`, which lists a term page only when it shows something under its mode; its fallback archive (for a theme without `renderTermArchive`) now draws the sub-term list too.
  
  Contract D moves to `theme@1.11`, strictly additive: `TermArchiveInput.showEntries?: boolean` (absent means `true`). When `false`, a theme draws neither the entry list nor the "nothing is filed here" message nor the pager.

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.2.7
  - @cogenta/render@0.6.8

## 0.9.4

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.2.6
  - @cogenta/render@0.6.7

## 0.9.3

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.2.5
  - @cogenta/render@0.6.6

## 0.9.2

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.2.4
  - @cogenta/render@0.6.5

## 0.9.1

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.2.3
  - @cogenta/render@0.6.4

## 0.9.0

### Minor Changes

- [#45](https://github.com/cogenta-cms/cogenta/pull/45) [`9178b5c`](https://github.com/cogenta-cms/cogenta/commit/9178b5c4ab793c5f17f10c74350f30034e1b208a) Thanks [@georgesmomo](https://github.com/georgesmomo)! - A site published in several languages is bilingual for real. Scaffolded with locales `fr,en` (default `fr`), every blueprint now serves its routed collections under a locale prefix: the default language at its usual addresses, the other at `/en/…`, including its own home page at `/en/`. The blog blueprint also ships its English words as translations of its French pages and essays, with their own navigation, settings and widgets. Lists on a page (`collectionList`, latest, related, popular, archives, subject counts) show the entries of the page's own language. `theme@1.10` (additive) adds `ChromeInput.languages` and `renderLanguageSwitcher` to `@cogenta/theme-kit`, and `ChromeInput.homeHref` is now the language's home (`/en/`) on a page in a language served under a prefix; the blog theme draws the switcher in its header.
  
  `buildPath` accepts `{ defaultLocale }`, and every caller that names a public address now passes it: links, preview links, MCP and agent redirect targets, menu entries, content-webhook `path` and slug-change redirect origins all drop the default-locale prefix on a localised route (a redirect is recorded from `/blog/old`, not `/fr/blog/old`; a webhook carries `/blog/post`, not `/fr/blog/post`). Single-language sites, and collections not routed by locale, are unchanged.
  
  A site scaffolded before this keeps its schema (ADR-0010, ADR-0023: the schema is never rewritten by a server or a bootstrap). The new operator command `cogenta schema localize-routes` (dry run unless `--write`) brings `cogenta.schema.mjs` to the same routing and prints the 301 redirects the move needs; run it on a development copy, commit the file, deploy it. Other themes do not draw the switcher yet.

### Patch Changes

- Updated dependencies [[`b32a6bd`](https://github.com/cogenta-cms/cogenta/commit/b32a6bd051ab887f8f14507693abccf34ee655e8)]:
  - @cogenta/render@0.6.3
  - @cogenta/blocks@1.2.2

## 0.8.1

### Patch Changes

- Updated dependencies [[`8b366d5`](https://github.com/cogenta-cms/cogenta/commit/8b366d5ef7aaab8051a3c827616c432d58541ac7)]:
  - @cogenta/blocks@1.2.1
  - @cogenta/render@0.6.2

## 0.8.0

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
- Updated dependencies [[`d1231ec`](https://github.com/cogenta-cms/cogenta/commit/d1231ecea97b3b472a78bef07931e32fedcde900)]:
  - @cogenta/blocks@1.2.0
  - @cogenta/render@0.6.1

## 0.7.2

### Patch Changes

- [`5bdb9f4`](https://github.com/cogenta-cms/cogenta/commit/5bdb9f4dff7529f303ec38940d79e0e59452b502) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Stop rendering a list item that has nothing in it.
  
  Pressing Enter twice at the end of a bullet list used to leave an empty item
  behind — the editor had no way out of a list but the toolbar's "Paragraph"
  button — and it was saved as it stood, `listItem: "bullet"` with `text: ""`,
  then drawn on the public page as an empty `<li></li>`. A screen reader
  announces that as a list item with no content, and it shifts every visible
  bullet down by one.
  
  The editor no longer creates them (`@cogenta/admin`, same release). This is
  what happens to the ones already stored, on pages nobody will reopen: the
  item is not drawn. The stored document keeps it — this decides what is worth
  drawing, it does not delete what somebody wrote.
  
  The list itself still renders as long as one item says something.
- Updated dependencies [[`ab0bf4f`](https://github.com/cogenta-cms/cogenta/commit/ab0bf4fe4d79d668e857ecc13cc882a80179e10b), [`9cbd623`](https://github.com/cogenta-cms/cogenta/commit/9cbd623fa7898f276d82c72f2467aa8f5ee39785), [`c082c31`](https://github.com/cogenta-cms/cogenta/commit/c082c31a106cd1c8ea3d4d7a7c7600a7e4d61aab)]:
  - @cogenta/render@0.6.0
  - @cogenta/blocks@1.1.7

## 0.7.1

### Patch Changes

- Updated dependencies [`8bd7c89`]:
  - @cogenta/render@0.5.0
  - @cogenta/blocks@1.1.6

## 0.7.0

### Minor Changes

- Author archives: a byline now leads to its author's page
  
  `cogenta serve` answers `/archive/author/{slug}` with what an author published, their bio
  and portrait on top, through the same archive rendering as term and date archives. Only an
  account with a public name and at least one published dated entry has one; any other slug
  is a 404, so the addresses never list a site's accounts. Author archives are in the sitemap.
  
  Contract D `theme@1.8`, additive: `PageEntryAuthor.href` and `TermArchiveInput.intro`, with
  `authorNode` and `renderArchiveIntro` in `@cogenta/theme-kit`. Every theme links its byline
  and shows the intro; a theme that ignores both renders exactly as before.

- Embed previews: an embedded video shows its title and thumbnail, without calling the provider for the visitor
  
  An embed address is resolved through the provider's fixed oEmbed endpoint (YouTube, Vimeo,
  Dailymotion, Spotify, SoundCloud, Bluesky) — never an address a user supplied, redirects
  refused, thumbnails only from the provider's image hosts, as an image, under 2 MB. What it
  says is cached (`@cogenta/schema`'s `cogenta_embed_previews` table), and its thumbnail is
  copied into the site's storage and served at `/_cogenta/embeds/{hash}`.
  
  `@cogenta/api` adds `resolveEmbed`, `createEmbedPreviewService` and `POST /api/embeds/resolve`
  — for accounts that can update a collection, 30 a minute each — and `@cogenta/core` the
  `EMBED_URL_INVALID` and `EMBED_RATE_LIMITED` codes. A thumbnail is stored under the hash of its
  bytes, so variants of one address share one file. `cogenta serve` loads
  the page's previews before rendering and resolves missing ones in the background — a render
  never waits on the network. Contract D `theme@1.9`, additive: `RenderContext.embedPreview`,
  with `embedFrameTitle` and `renderEmbedPreview` in `@cogenta/theme-kit`; every theme names its
  player by the title and shows the preview on its consent card. Contract B is unchanged.

### Patch Changes

- Updated dependencies [`2a34b50`]:
  - @cogenta/render@0.4.0
  - @cogenta/blocks@1.1.5

## 0.6.0

### Minor Changes

- Comments, public forms and search speak the site's language
  
  The comment section and its form were English on every site: `renderCommentsSection`
  now reads every word from `THEME_STRINGS` (French and English), writes dates in
  the page's language, accepts the page's own translator (`t`) and shows what
  became of a comment just sent (`notice`: published, awaiting review, or why it
  failed). `commentNoticeFor` reads that from the redirect; a comment held as spam
  reads as awaiting review, and a tripped honeypot only as a failure.
  
  `@cogenta/comments` sends a no-JavaScript submission back to `#cg-comments`,
  where the notice is. `cogenta serve` passes the notice and the page translator,
  and writes `/forms/{name}` and `/search` in the site's language: buttons, field
  errors, and refusals chosen by error code rather than the API's English message.
  Every theme styles the notice as it styles a form's message.

## 0.5.4

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.1.4
  - @cogenta/render@0.3.6

## 0.5.3

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.1.3
  - @cogenta/render@0.3.5

## 0.5.2

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.1.2
  - @cogenta/render@0.3.4

## 0.5.1

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.1.1
  - @cogenta/render@0.3.3

## 0.5.0

### Minor Changes

- A block a plugin provides is rendered on the page
  
  Contract D grows one optional field, `RenderContext.blockNodes` (`theme@1.7`):
  markup the host already produced, keyed by the block's contract B `_key`. A
  theme honours it with one line — `providedBlockNode(block, ctx)` — and a theme
  that does not is not broken: it renders the block's declared fallback, which
  is the degradation contract B has promised since L3. The ten themes in this
  repository honour it.
  
  `cogenta serve` runs a plugin's `onRenderBlock` handler in the
  permission-restricted child process, with exactly the capabilities that plugin
  was granted, and checks the tree it returns against a tag and attribute
  allowlist before it reaches a page: no `script`, no `on*`, no `javascript:`,
  bounded depth, node count and text. A plugin that throws, times out or returns
  something else degrades to its fallback — the page is never defaced and never
  emptied.
  
  Rendered trees are cached against the plugin, its version, the block type, the
  stored values and the locale, so a block is not a forked process per visit.
  `PluginRuntime` gains `invokeHandler`, so this runs under the same concurrency
  ceiling, grants and disable-on-violation policy as a plugin route.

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

- Updated dependencies [`6a2b8c4`, `6fc014e`]:
  - @cogenta/blocks@1.1.0
  - @cogenta/render@0.3.2

## 0.4.1

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.0.6
  - @cogenta/render@0.3.1

## 0.4.0

### Minor Changes

- [`e5126ed`](https://github.com/cogenta-cms/cogenta/commit/e5126ed095b7ea326d765f86b3620935fd5670d9) Thanks [@georgesmomo](https://github.com/georgesmomo)! - **Contract D `theme@1.5`: an entry page can show the entry's own fields.**
  `PageEntryMeta` gains an optional `fields` record carrying the entry's plain
  values (text, slug, number, boolean, date, datetime, select, color), so a
  product page can finally print its price and whether it is in stock, and a
  dish its price. Rich text, media, relations and blocks are never included.
  Strictly additive: a `theme@1.4` theme ignores the field and renders exactly
  as before.

- Contract D `theme@1.6` (L30): widget areas. `ChromeInput.widgets` carries the footer columns to a theme that declares `widgetAreas`, and `PageContent.widgets` the areas a theme adds of its own, as finished view models (`ResolvedWidget`: text, image, gallery, embed, quote, call to action, links, contact, about, entries, terms, tag cloud, archives, comments, search, social, form, table of contents, calendar). `renderWidgetArea` and `renderFooterWidgets` are the shared rendering every theme can use. The standard page areas are placed by the host in one markup every theme styles (`cg-sidebar-layout`: the sidebar beside the content of a reading page, bands elsewhere). Both fields are optional: a theme that ignores them renders as before.

### Patch Changes

- Widget areas on the public site (L30). `cogenta serve` resolves the widgets of every page it renders (entries, term and date archives, search, forms), decides their visibility for the real request, reads their data through the permission-checked gateway, and either hands them to a theme that places them itself (`widgetAreas` export, contract D `theme@1.6`) or places them around the theme's output. It mounts `/api/widgets`, serves date archives at `/archive/{collection}/{year}/{month}`, follows widget dropdowns through `/_cogenta/go` (same-site paths only), includes widgets in backups and clears them on a sample-data reset. Headings of running text now carry an `id`, so a table of contents can link to them.

- [`cbfcc6d`](https://github.com/cogenta-cms/cogenta/commit/cbfcc6d9f36e18813d40a2a9bee41c3bb34e34bb) Thanks [@georgesmomo](https://github.com/georgesmomo)! - The GitHub, Mastodon, Bluesky, TikTok, Threads and Pinterest icons in
  `renderSocialLinks` are now the platforms' real silhouettes (Simple Icons,
  CC0-1.0) instead of shapes built from circles and rectangles, which read as a
  blob, a speech bubble or a stray letter in every theme's footer. Markup is
  unchanged apart from the icon paths.
- Updated dependencies [[`bea9ead`](https://github.com/cogenta-cms/cogenta/commit/bea9eadcae2d5d49e3272eeb2437d135ee012c37)]:
  - @cogenta/render@0.3.0
  - @cogenta/blocks@1.0.5

## 0.3.3

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.0.4
  - @cogenta/render@0.2.4

## 0.3.2

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.0.3
  - @cogenta/render@0.2.3

## 0.3.1

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.0.2
  - @cogenta/render@0.2.2

## 0.3.0

### Minor Changes

- [`e6e0c55`](https://github.com/cogenta-cms/cogenta/commit/e6e0c55fcd5750d9b537825b454653a96cafcb61) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Add `renderThemeToggle` and `THEME_TOGGLE_SCRIPT`: a shared, zero-dependency light/dark/system control every built-in theme can wire into its own chrome. Every theme's `tokens.css` already carried the full tri-state CSS pattern (`:root`, `prefers-color-scheme`, `[data-theme="dark"]`) — nothing ever set the attribute, so dark mode was invisible without changing the OS preference. `THEME_STRINGS` gains three new keys (`theme.toggle.switchToLight/Dark/System`, en/fr).

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.0.1
  - @cogenta/render@0.2.1

## 0.2.0

### Minor Changes

- 722fc6b: The site's logo, dark logo, favicon and share image now reach the rendered page
  (contract D `theme@1.3`, additive).
  
  All four were writable from the admin's Appearance screen, saved, and read back —
  and read by nothing else at all. A site that uploaded its logo still served Cogenta's
  default favicon and its own name as plain text on every page.
  
  - `@cogenta/theme-kit` gains `ChromeBrand`, the optional `ChromeInput.brand`, and
    `renderBrandMark()` — one `<picture>` with a `prefers-color-scheme` source, the
    site name always written as `alt`. A theme that ignores `brand` renders exactly as
    before; nothing about `theme@1.2` changed.
  - The five built-in themes each place the mark in their own chrome (a header bar, a
    masthead nameplate, a storefront bar), never a shared template, and each keeps the
    site name in text somewhere on the page so a failed logo never leaves it unnamed.
  - `cogenta serve` resolves the four media ids live per request, through the same
    `/_image` endpoint and the same batch media loader every other image uses. A media
    that is missing, or is not an image, falls back rather than emitting a broken tag.
  
  Two decisions worth knowing:
  
  - `shareImageMediaId` is now a **source for** `seo.defaultSocialImageUrl`, not a rival
    to it: the SEO pipeline still reads one field, and the appearance screen's picker
    wins when it is set. Neither of the two competing settings is left silently dead.
  - The favicon fallback is branding-aware. Cogenta's default icon *is* Cogenta's logo,
    so a white-labelled site falls back to its own replacement logo, and to no
    `<link rel="icon">` at all when it has none — rather than getting somebody else's
    mark back in the browser tab.
- befad6d: `theme@1.4` (L25 D2), strictly additive.
  
  `ChromeInput` gains four optional fields — `tagline`, `social` (a `ChromeLink[]`),
  `footerNote`, `headerAction` — plus the new `ChromeLink` interface. `renderSocialLinks(social, options?)`
  renders them as an icon-link list (X, Facebook, Instagram, LinkedIn, YouTube, GitHub, a
  detected Mastodon instance, Bluesky, TikTok, Threads, Pinterest, and a generic fallback),
  each icon paired with visually-hidden label text (`class="cg-visually-hidden"` — a theme
  that renders this must define that class itself; `@cogenta/theme-kit` ships no CSS).
  
  `entryImage(entry, ctx, options?)` reads an entry's cover image from whichever of
  `coverImage`/`cover`/`image`/`featuredImage`/`photo`/`thumbnail`/`seoImage` it declares,
  in that order.
  
  `PageContent` gains an optional `entry: PageEntryMeta` (publishedAt/updatedAt/image/
  excerpt/author/terms/readingMinutes), and the new `entry-header.ts` exports
  `renderEntryHeader(page, ctx, options?)` — the shared way a theme turns that into an
  `<header>` (eyebrow of taxonomy terms, title, excerpt, date/author/reading-time meta
  line, cover). Returns `null` when `page.entry` is absent or the page's own blocks already
  draw a heading (a `hero`), so a theme using it never renders two `h1`s.
  
  `renderIcon(name, options?)` (new `icons.ts`) renders one of ~50 named outline icons as an
  inline `<svg>`, for contract B's `featureGrid.items[].icon` — `null` for an unrecognised
  name, which is a theme's signal to keep whatever fallback it drew before.
  
  Every addition is optional; a theme built against `1.3`, and a host that never wires any
  of the new fields, both keep rendering exactly as before.
  
  Also adds `THEME_STRINGS`/`createThemeTranslator()`: the dozen visitor-facing strings the
  block vocabulary asks for through `RenderContext.t` (`collection.empty`, `embed.open`,
  `entry.readingTime`, …), in English and French with `{{placeholder}}` interpolation and a
  per-theme override hook. Until now `cogenta serve` passed `t: (key) => key`, so an empty
  list printed the literal text `collection.empty` on the public page.
- a6530f6: Taxonomy terms finally have a public page (contract D `theme@1.3`, additive).
  
  ADR-0022 shipped native taxonomies and the admin has let an editor point a menu item
  at a term ever since — and `resolveMenuTerm` answered `route: null` for every one of
  them, honestly, because no site rendered such a page. A term was a filing cabinet with
  no door.
  
  - `GET /{taxonomy}/{term-slug}` lists every published entry filed under a term, newest
    first, across every collection that classifies with it. `?page=N` paginates; page 2
    and beyond are `noindex, follow` with a canonical of their own.
  - `@cogenta/theme-kit` gains `TermArchiveInput` and `ThemeModule.renderTermArchive` —
    **optional**: a theme that does not implement it still serves the page, in its own
    chrome, through a plain host-rendered list. The five built-in themes each implement
    it with their own layout, reusing their own `collectionList` card classes so an
    archive looks like that theme's lists rather than a sixth design.
  - `resolveMenuTerm` returns a real route, so a taxonomy menu item is a link.
  - `/sitemap.xml` lists every term that has something published under it.
  
  Two decisions: the URL pattern is fixed and resolved by the host **after** every real
  collection route has failed to match — so a `/blog/:slug` route can never be shadowed,
  and a taxonomy needs no `routing` of its own (which would have been a contract A
  change ADR-0022 deliberately avoided). And a term archive lists that term only; its
  sub-terms are offered as links rather than folded in, so what the page shows always
  matches the term that was asked for.
- 1995d35: Fiche 42 task 2 — the rich text vocabulary (contract A, ADR-0013) gains a
  `strikethrough` decorator and an `hr` (thematic break) node, both additive:
  `RICH_TEXT_DECORATORS` now includes `'strikethrough'` alongside the existing
  `strong`/`em`/`code`, and `richTextNodeSchema` accepts a third node shape,
  `{ _key: string, _type: 'hr' }`, carrying nothing beyond its key. No existing
  document changes shape — a `richText` value stored before this change parses
  identically after it. A consumer still on the previous minor cannot validate
  a document that uses either addition, the same one-directional compatibility
  already accepted for `schema@2.1`'s `reviewState` and `tools@1.1`'s
  `document.extract`.
  
  `@cogenta/blocks`'s own temporary mirror of the richText shape (used to
  validate a `prose`/`quote`/`testimonial`/`faq`/`accordion` block's body)
  gains the same `hr` node — its `marks` field was already an open string
  array, so `strikethrough` needed no change there.
  
  `@cogenta/theme-kit`'s `renderRichText` — the single function every theme in
  this monorepo imports rather than reimplementing (`@cogenta/theme-canonical`
  and the four site themes' `blocks/prose.ts` all call it directly) — renders
  `strikethrough` as `<s>` (semantically "no longer accurate", not `<del>`,
  which would imply an edit-tracking deletion) and a thematic break as a bare
  `<hr class="cg-prose__rule">`. `@cogenta/theme-canonical` re-exports the
  same function unchanged; its own `prose` block snapshot fixture now
  exercises both additions end to end.
  
  `@cogenta/admin` (private, no changeset) gains the corresponding editor
  support: a strikethrough toolbar button, a horizontal-rule insert button and
  slash-menu entry, Markdown (`~~text~~`, a bare `---` line) and HTML (`<s>`,
  `<hr>`) source-view round-tripping, and clean-paste recognition of `<s>`/
  `<strike>`/`<del>` and a pasted `<hr>` (previously dropped outright).
  
  Same commit also fixes an unrelated, pre-existing CSS bug (fiche 42 task 1):
  `.rich-text-editor__surface` had no `min-height` outside fullscreen, so a
  freshly opened entry's editing area measured exactly one line. `@cogenta/admin`
  only; no published-package surface involved.
- 4335296: Add `resolveBlockForRender` (fiche 43, sous-chantier C(ii)) and `withBlockVariant`
  (sous-chantier D, RFC 0002), both additive exports.
  
  `resolveBlockForRender` finishes wiring `@cogenta/blocks`'s `BlockRegistry` into the
  actual render path: a placed block whose exact type the active theme does not implement
  now follows its declared `fallback` chain and renders as the nearest block the theme does
  implement, rather than a silently blank slot. Every one of the five in-house themes calls
  it once, inside their own `renderBlock`.
  
  `withBlockVariant` stamps a placed block's optional `variant` (`blocks@2.0`, RFC 0002) onto
  the element it rendered to, as one `data-variant-<axis>` attribute per axis actually set —
  a theme's CSS then resolves each to its own token. Both functions are pure and have no
  effect on a block that carries neither a theme-private type nor a `variant`: existing
  content renders unchanged.

### Patch Changes

- a915e1a: Fixes from the final live review of every scaffolded blueprint (L25): the association
  theme's event cards stack their cover over a date + text row and never exceed three
  columns (a fourth column broke every word in two); embed placeholders name the provider
  ("Open on YouTube", "Open the original") instead of printing its raw id; cover art walks
  its flat families by seed so consecutive covers never repeat; the magazine front page no
  longer opens on the same story twice.
- 05f9e29: Fixes `renderSocialLinks`' Instagram, YouTube and Threads icons (and the
  generic fallback "chain link" icon), found while seeding real social links
  on `@cogenta/theme-association`'s own scaffolded site: each of these icons
  draws two nested contours meant to punch a hole in each other (Instagram's
  square frame and its lens, YouTube's frame around its play triangle,
  Threads' loop, the fallback's two link rings) via `fill-rule="evenodd"` —
  but `evenodd` only cancels overlap *within one path's own subpaths*, never
  across sibling `<path>` elements, and each contour was rendered as its own
  separate element. The result was a solid, illegible blob instead of the
  intended ring for every one of these four icons on every theme that uses
  `renderSocialLinks` (this package is shared across all of them). Contours
  meant to subtract from one another are now joined into a single path's `d`;
  shapes meant to sit solid beside a neighbour (a flash dot, a play triangle)
  stay their own element so they are never accidentally cancelled by it.
- Updated dependencies [4335296]
- Updated dependencies [7a59646]
- Updated dependencies [562c9c1]
- Updated dependencies [a15b1ae]
- Updated dependencies [86fc9cf]
- Updated dependencies [54409f3]
- Updated dependencies [1995d35]
  - @cogenta/blocks@1.0.0
  - @cogenta/render@0.2.0
