# @cogenta/theme-docs

## 0.6.9

### Patch Changes

- Updated dependencies [[`659bf4b`](https://github.com/cogenta-cms/cogenta/commit/659bf4b37eeeb30ab716e5e544c7d2869239cea4), [`b1c2c3a`](https://github.com/cogenta-cms/cogenta/commit/b1c2c3a2e5f9ec07973452140e6f4042ea574954)]:
  - @cogenta/render@0.6.9
  - @cogenta/theme-kit@0.10.1

## 0.6.8

### Patch Changes

- [#75](https://github.com/cogenta-cms/cogenta/pull/75) [`684cbde`](https://github.com/cogenta-cms/cogenta/commit/684cbdefdd6afdb1d05349af8358c52a7ecc6949) Thanks [@georgesmomo](https://github.com/georgesmomo)! - A term archive page honours `TermArchiveInput.showEntries` (contract D `theme@1.11`): when the site owner chose a page that shows only the sub-terms, the theme draws neither the entry list, nor the "nothing is filed here" message, nor the pager. A host that does not set the field gets the page it always got.
- Updated dependencies [[`684cbde`](https://github.com/cogenta-cms/cogenta/commit/684cbdefdd6afdb1d05349af8358c52a7ecc6949)]:
  - @cogenta/theme-kit@0.10.0
  - @cogenta/blocks@1.2.7
  - @cogenta/render@0.6.8

## 0.6.7

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.2.6
  - @cogenta/render@0.6.7
  - @cogenta/theme-kit@0.9.4

## 0.6.6

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.2.5
  - @cogenta/render@0.6.6
  - @cogenta/theme-kit@0.9.3

## 0.6.5

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.2.4
  - @cogenta/render@0.6.5
  - @cogenta/theme-kit@0.9.2

## 0.6.4

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.2.3
  - @cogenta/render@0.6.4
  - @cogenta/theme-kit@0.9.1

## 0.6.3

### Patch Changes

- Updated dependencies [[`9178b5c`](https://github.com/cogenta-cms/cogenta/commit/9178b5c4ab793c5f17f10c74350f30034e1b208a), [`b32a6bd`](https://github.com/cogenta-cms/cogenta/commit/b32a6bd051ab887f8f14507693abccf34ee655e8)]:
  - @cogenta/theme-kit@0.9.0
  - @cogenta/render@0.6.3
  - @cogenta/blocks@1.2.2

## 0.6.2

### Patch Changes

- Updated dependencies [[`8b366d5`](https://github.com/cogenta-cms/cogenta/commit/8b366d5ef7aaab8051a3c827616c432d58541ac7)]:
  - @cogenta/blocks@1.2.1
  - @cogenta/render@0.6.2
  - @cogenta/theme-kit@0.8.1

## 0.6.1

### Patch Changes

- [#36](https://github.com/cogenta-cms/cogenta/pull/36) [`96b7dd8`](https://github.com/cogenta-cms/cogenta/commit/96b7dd84544b24b938ef812e3ee5bf892770241e) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Appearance, widgets, plugins, SEO and redirects polish: a redirect source or target with a scheme (for example `javascript:`) is refused, plugin manifest errors no longer name server paths, the public theme toggle changes the page on its first click, the 404 and search pages are legible in dark mode, and several theme control borders reach 3:1 contrast.

- [#29](https://github.com/cogenta-cms/cogenta/pull/29) [`d1231ec`](https://github.com/cogenta-cms/cogenta/commit/d1231ecea97b3b472a78bef07931e32fedcde900) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Security review of 2026-10-21 — every finding fixed, each with a test that failed before the fix.
  
  - **Theme sandbox ran untrusted code in the server** (critical). Validating a sandbox write imported the file into the `cogenta serve` process, so a theme ZIP or a file written by the theme agent ran with the server's environment and database. Sandbox modules are now imported, previewed and checked only in a child process under Node's permission model (`--permission`, the sandbox and installed packages readable, empty environment): `@cogenta/plugins` gains `runIsolatedModule({ readPaths })`, `inspectIsolatedModule` and `moduleReadPaths`. A deploy also refuses sources using `process`, `globalThis`, dynamic `import()` and similar, and the admin says plainly that a deployed theme runs with the site's rights.
  - **Plugin sandbox escape**: a refused SDK call rejected with an error of the host realm, whose `constructor` reached the real `process` (and with it unrestricted `fetch`). Errors now cross as strings.
  - **Stored XSS through `javascript:` links**: contract B accepted `javascript:`, `vbscript:` and `data:` in call-to-action targets, rich-text links, `url`-format fields and logo links. They are refused on write (`isScriptUrl`, `@cogenta/blocks`) and neutralised on output for every theme and plugin tree (`safeUrlAttribute` in `@cogenta/theme-kit`'s `serialize`). The admin's theme previews are iframes with scripting disabled (`sandbox`).
  - **Sign-in brute force**: the attempt is now reserved before the password is checked (`RateLimiter.reserve`), closing a race that allowed ~1,000 guesses per window; failures are counted per account and address, the account alone only at ten times the threshold (no lockout of an owner by a stranger); an unknown address costs the same password check; the reset mail is sent without making the answer wait. Changing one's password signs out every other session.
  - **Open redirects**: `/_cogenta/unlock`'s `next`, prefix redirect rules (`/blog/*` → `/` asked for `/blog//evil.example`) and redirect rows (also written by the Site Monitor agent) can no longer point off-site.
  - **Denial of service**: about 70 regular expressions that backtracked quadratically (a URL of 16,000 slashes held the event loop for a second; a hostile e-mail in a public form or comment, longer) are rewritten in linear form; anonymous request bodies are capped at 1 MiB (a public form's file upload keeps its own ceiling); a PDF's total decompression is bounded; a password-protected page also has a per-page attempt ceiling.
  - **AI**: tool results reach the model as escaped DATA blocks (R8); a delegated agent never gets more autonomy than its delegator (`stricterAutonomy`); private and password-protected entries are no longer indexed for the assistant's chat; moving a provider's endpoint requires its API key again (`PROVIDER_KEY_REQUIRED`, a new error code), so a stolen session cannot send the saved key elsewhere; changes to agents, providers, skills, prompts and MCP connections are recorded in the audit log; a disabled account loses its rights on linked chat channels at once; linking and approval codes are drawn without modulo bias.
  - **Import**: a WordPress media download checks every redirect hop as a public address and stores the file under the type its bytes deserve.
- Updated dependencies [[`96b7dd8`](https://github.com/cogenta-cms/cogenta/commit/96b7dd84544b24b938ef812e3ee5bf892770241e), [`d1231ec`](https://github.com/cogenta-cms/cogenta/commit/d1231ecea97b3b472a78bef07931e32fedcde900)]:
  - @cogenta/theme-kit@0.8.0
  - @cogenta/blocks@1.2.0
  - @cogenta/render@0.6.1

## 0.6.0

### Minor Changes

- [#28](https://github.com/cogenta-cms/cogenta/pull/28) [`ab0bf4f`](https://github.com/cogenta-cms/cogenta/commit/ab0bf4fe4d79d668e857ecc13cc882a80179e10b) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Ship the fonts with the theme instead of fetching them from Google.
  
  Every theme loaded its typefaces with an `@import` to `fonts.googleapis.com`, which sent
  the IP address of every visitor to Google before any consent — a practice the regional
  court of Munich held unlawful under the GDPR (LG München I, 20 January 2022, 3 O 17493/20).
  
  Each theme package now carries its faces in `fonts/` (WOFF2, Latin and Latin Extended
  subsets, variable fonts where the family has one, SIL Open Font License text and a
  `README.md` next to the files) and declares them in `src/styles/fonts.css`, which
  `theme.css` imports where the remote `@import` used to be. The families, weights, widths
  and italics are exactly the ones each theme asked Google for, so the typography does not
  change: before and after screenshots of the entreprise, blog and magazine themes are
  identical pixel for pixel.
  
  The `@font-face` rules point at `/_cogenta/fonts/<theme>/<file>`, which `cogenta serve`
  (`@cogenta/cli`) answers from the package. **Update `@cogenta/cli` with the theme**: an
  older `cogenta serve` does not know that route and the page falls back to the next family
  of its font stack. The package now publishes `fonts/` and exports `./fonts/*.woff2` and
  `./fonts/manifest.json`.

- [#28](https://github.com/cogenta-cms/cogenta/pull/28) [`d73af6f`](https://github.com/cogenta-cms/cogenta/commit/d73af6ff717e4ec2c38b5329c6e6c2fb3efa379d) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Documentation in French renders as well as documentation in English, and "On this page" is
  reachable on a phone.
  
  - Notes labelled `Remarque`, `Astuce`, `Attention`, `Avertissement` or `Mise en garde` are drawn
    as notes and warnings, like `Note`, `Tip` and `Warning`; French key names (`Entrée`, `Échap`,
    `Maj`, ...) are set as keys.
  - Below 80 rem, where the right-hand rail does not fit, the table of contents is now a
    disclosure under the page summary (no script). It is a second copy of the same list, hidden
    from everyone (screen readers included) wherever the rail shows.
  - Pull quotes use « guillemets » with narrow no-break spaces under `lang="fr"`.
  - A short page (a search with no result, a 404) keeps the footer at the bottom of the window.

### Patch Changes

- [#28](https://github.com/cogenta-cms/cogenta/pull/28) [`c082c31`](https://github.com/cogenta-cms/cogenta/commit/c082c31a106cd1c8ea3d4d7a7c7600a7e4d61aab) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Improve built-in admin status contrast in light mode, keep documentation headers and long titles within narrow viewports, give search landmarks contextual names, and enlarge portfolio fact links for touch interaction.

- [`cf158d8`](https://github.com/cogenta-cms/cogenta/commit/cf158d838033f7f2e54d7a16ae1b924d3a92b669) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Give a logo that links out the organisation's name as the link's own name.
  
  Contract B says of the `logos` block's `name` field: "It is also the accessible
  name of the link." Every theme passed it to `image()` as `altFrom`, which is
  only the fallback used when the media library has no alt text of its own. For a
  logo that did have one — the ordinary case — the name was dropped, and the
  link's accessible name became the alt text of the picture inside it: a link to
  a farm announcing itself as "A pear poached dark red in Beaujolais". That is a
  WCAG 2.4.4 failure, and the row of logos was unusable by anyone listening to it.
  
  The link now carries the name. Nothing changes visually, and an unlinked logo
  keeps the documented fallback behaviour.
- Updated dependencies [[`ab0bf4f`](https://github.com/cogenta-cms/cogenta/commit/ab0bf4fe4d79d668e857ecc13cc882a80179e10b), [`5bdb9f4`](https://github.com/cogenta-cms/cogenta/commit/5bdb9f4dff7529f303ec38940d79e0e59452b502), [`9cbd623`](https://github.com/cogenta-cms/cogenta/commit/9cbd623fa7898f276d82c72f2467aa8f5ee39785), [`c082c31`](https://github.com/cogenta-cms/cogenta/commit/c082c31a106cd1c8ea3d4d7a7c7600a7e4d61aab)]:
  - @cogenta/render@0.6.0
  - @cogenta/theme-kit@0.7.2
  - @cogenta/blocks@1.1.7

## 0.5.7

### Patch Changes

- Updated dependencies [`8bd7c89`]:
  - @cogenta/render@0.5.0
  - @cogenta/blocks@1.1.6
  - @cogenta/theme-kit@0.7.1

## 0.5.6

### Patch Changes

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
- Updated dependencies [`da25802`, `4747d81`, `2a34b50`]:
  - @cogenta/theme-kit@0.7.0
  - @cogenta/render@0.4.0
  - @cogenta/blocks@1.1.5

## 0.5.5

### Patch Changes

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
- Updated dependencies [`b5eef37`]:
  - @cogenta/theme-kit@0.6.0

## 0.5.4

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.1.4
  - @cogenta/render@0.3.6
  - @cogenta/theme-kit@0.5.4

## 0.5.3

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.1.3
  - @cogenta/render@0.3.5
  - @cogenta/theme-kit@0.5.3

## 0.5.2

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.1.2
  - @cogenta/render@0.3.4
  - @cogenta/theme-kit@0.5.2

## 0.5.1

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.1.1
  - @cogenta/render@0.3.3
  - @cogenta/theme-kit@0.5.1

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

### Patch Changes

- Updated dependencies [`6a2b8c4`, `860bb0d`, `6fc014e`]:
  - @cogenta/blocks@1.1.0
  - @cogenta/theme-kit@0.5.0
  - @cogenta/render@0.3.2

## 0.4.1

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.0.6
  - @cogenta/render@0.3.1
  - @cogenta/theme-kit@0.4.1

## 0.4.0

### Minor Changes

- [`205e165`](https://github.com/cogenta-cms/cogenta/commit/205e165e5b8b2a64564bc6f35d344eb8d7d95496) Thanks [@georgesmomo](https://github.com/georgesmomo)! - The documentation theme is redesigned for first-class technical documentation:
  white and a cool grey scale, a near-black ink and one deep petrol teal kept for
  links, the page being read and focus, with IBM Plex Sans for everything a reader
  reads and IBM Plex Mono for code.
  
  What changes on a site:
  
  - **A documentation page** has three columns on a wide screen: the navigation,
    held in view as the page scrolls and grouped by section with the current page
    marked; the article, with a breadcrumb, the title, the entry's summary under
    it, and the date the page last changed; and "On this page", built from the
    article's own headings. The table of contents goes below 80rem, and below
    64rem the navigation folds into a disclosure at the top of the article that
    names the current section and page. Previous and next links at the bottom
    follow the documentation's reading order. The navigation now orders sections
    by the smallest `order` they hold, so a section never jumps when two pages
    were created in the same millisecond.
  - **Running text** reads four shapes an editor can already write, and renders
    them as documentation furniture. Every other theme keeps rendering the same
    data as ordinary paragraphs and lists:
    - a paragraph whose spans are all marked `code` is a code block; when its
      first span is also bold, that span is the block's label (a file name, or
      "Terminal"). Long lines scroll inside the block, comment lines are set as
      comments, and in a shell example the `$ ` prompt cannot be selected and
      program output is set apart;
    - a blockquote opening on a bold "Note", "Tip", "Important", "Warning" or
      "Caution" is a note (teal rule for notes and tips, ink rule otherwise);
    - a bulleted list whose items all open on a span marked only `code` is a
      reference table: the term, an optional italic type or default, and the
      description, aligned in columns between hairlines;
    - inline code holding a key or a key chord (`Ctrl+C`) is set as keys.
    `h2` and `h3` headings get an id and link to themselves.
  - **The home page hero** carries a large search field: a real `GET /search`
    form, no script. The header carries a compact one, the top sections, and on a
    phone a search link and a menu that opens without a script.
  - `featureGrid` is short entries hanging from hairlines in up to four columns,
    without icon tiles; a `collectionList` of `doc_page` entries is the whole
    documentation in one column per section; other lists are ruled indexes or
    columns of framed pictures. `faq` answers in the open beside its title,
    `accordion` is ruled rows, `stats` and `statCounter` ruled figures in tabular
    numerals, `pricingTable` plans side by side between hairlines, `cta` a close
    between two rules, and `quote`/`testimonial` a quotation hanging from an ink
    rule.
  - The footer is organised in columns: an unlinked item
    (`submenu-placeholder`) in the footer menu starts a column and names it. The
    legal line prints the copyright year and the product's name.
  - The dark palette is designed for reading code: a cool near-black ground, code
    raised a step above it, soft white text and a lifted teal; diagrams are
    dimmed slightly. No shadow, gradient, blur, pill or scroll animation remains,
    and the search results and term archive pages align with the rest of the site.
  
  Class names are new throughout (`cd-` prefix), so custom CSS written against the
  previous markup needs updating. An existing site keeps the fonts and colours of
  its current skin until that skin is updated: the theme reads both from the skin,
  so copy this theme's `tokens.json` into the site's `theme.tokens.json` (or set
  the skin's sans to IBM Plex Sans and its mono to IBM Plex Mono) to get the new
  typography and palette.

- The documentation theme now declares its widget areas and sets them in its own register. On a documentation page the sidebar becomes the right-hand rail it shares with "On this page": the contents stay in view while the page is read and the widgets sit at the foot of the rail, level with the end of the article, so the docs grid never gains a fourth column; a page with no contents gives the rail to the widgets, between 64rem and 80rem they close the article's column, and on a phone they follow the page. Beside search results and archives the same rail sits at the page's right edge. Footer widget columns are placed inside the theme's footer, above the legal line, and search result summaries take the theme's muted ink in dark mode. The documentation blueprint seeds a "Need help?" list and the 2.4 upgrade note on doc pages, and a "Popular pages" list beside search results.

### Patch Changes

- Updated dependencies [`58630a9`, [`bea9ead`](https://github.com/cogenta-cms/cogenta/commit/bea9eadcae2d5d49e3272eeb2437d135ee012c37), [`cbfcc6d`](https://github.com/cogenta-cms/cogenta/commit/cbfcc6d9f36e18813d40a2a9bee41c3bb34e34bb), [`e5126ed`](https://github.com/cogenta-cms/cogenta/commit/e5126ed095b7ea326d765f86b3620935fd5670d9), `41d2036`]:
  - @cogenta/theme-kit@0.4.0
  - @cogenta/render@0.3.0
  - @cogenta/blocks@1.0.5

## 0.3.3

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.0.4
  - @cogenta/render@0.2.4
  - @cogenta/theme-kit@0.3.3

## 0.3.2

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.0.3
  - @cogenta/render@0.2.3
  - @cogenta/theme-kit@0.3.2

## 0.3.1

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.0.2
  - @cogenta/render@0.2.2
  - @cogenta/theme-kit@0.3.1

## 0.3.0

### Minor Changes

- [`80ae76d`](https://github.com/cogenta-cms/cogenta/commit/80ae76db6578f34d3292a088b857dcf14c8acf31) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Wire the manual light/dark/system toggle (`renderThemeToggle`, `@cogenta/theme-kit`) into the header, styled to this theme's own icon-button register. Fix a real mobile bug found while verifying it: the header's desktop call-to-action button stayed visible below the 56rem breakpoint because the shared `.cg-action { display: inline-flex }` rule was declared later in the stylesheet than the mobile "hide" rule for `.cg-site-header__action`, winning the cascade tie — this squeezed the site name into wrapping onto a second line that visually overlapped the page content beneath the sticky header. The hide rule now chains the parent class to outrank `.cg-action` regardless of source order, and the site name gets `white-space: nowrap`/`flex-shrink: 0` as a second line of defence.

### Patch Changes

- Updated dependencies [[`e6e0c55`](https://github.com/cogenta-cms/cogenta/commit/e6e0c55fcd5750d9b537825b454653a96cafcb61)]:
  - @cogenta/theme-kit@0.3.0
  - @cogenta/blocks@1.0.1
  - @cogenta/render@0.2.1

## 0.2.0

### Minor Changes

- eb21099: L25 Phase 1 — a new documentation theme, built to `theme@1.4`: Docusaurus/GitBook
  register, IBM Plex Sans + IBM Plex Mono via Google Fonts, a neutral blue-grey palette
  with one blue accent (`#1d4ed8`), slate in dark mode.
  
  All seventeen contract-B blocks, a chrome with a genuine CSS-only mobile menu (a
  `<details>` disclosure duplicating the desktop nav, hidden by `display:none` at the
  inactive breakpoint so nothing extra reaches the accessibility tree), a footer in three
  columns (brand + tagline + socials, footer nav, an "about" note plus Cogenta's own
  credit).
  
  The one structurally new piece: a doc page renders as two columns, CSS-only. The
  sidebar comes from the page's own *first* block — a `collectionList` on `doc_page` the
  `documentation` blueprint seeds on every doc page for exactly this purpose — grouped by
  the entry's own `section` field and ordered by its own `order` field (neither is a valid
  `collectionList.sort.field`, so the theme re-groups and re-sorts the already-fetched
  slice itself). The current page is highlighted by comparing each candidate's own
  `entryHref` against `ctx.url.pathname`; the same comparison supplies the section name for
  a "section › title" breadcrumb. The sidebar renders in **two copies**, not one shared
  `<details>` toggled by breakpoint: verified live in a real Chrome tab, a single
  `<details>` forced open above the two-column breakpoint by a higher-specificity
  `display: block` rule rendered an *empty* sidebar column at 1280px, because Chrome hides
  a closed `<details>`'s non-summary content through its own internal
  `::details-content` box rather than through the plain CSS the spec text describes — a
  content-side `display` override does not reliably win against that. The desktop column
  is therefore a plain, always-live `<nav>` (nothing to collapse), and only the
  narrow-viewport copy is a real `<details>` ("On this site") — exactly the technique the
  header's own CSS-only mobile menu already uses, and for the same reason: exactly one
  copy is ever `display: block` at a given width, so a screen reader is never offered two
  "Documentation" navigations at once.
  
  `prose.ts` promotes a rich-text paragraph whose only content is a single `code`-marked
  span (the one "code block" shape contract A's frozen rich-text schema can express) to a
  real `<pre><code>` — the only theme-side post-processing of `@cogenta/theme-kit`'s own
  `renderRichText` output, and the reason this theme's doc pages have honest, readable
  code samples rather than an inline `<code>` wrapped in a paragraph.
  
  `collectionList` also gains a second shape for the home page's "All guides" index: on
  the `doc_page` collection specifically, entries are grouped by section (alphabetical) and
  ordered by their own `order` field, rendered as a compact multi-column table of contents
  rather than the general row list (which shows `entryImage` — `theme@1.4` — when the
  entry carries one, alongside every other collection).
  
  ≥150 tests: 17 block suites, the shared design-system/isolation/font-display/tokens/page/
  chrome/chrome-brand/theme-block-variant/theme-block-fallback/term-archive suites (the same
  discipline every L23/L25 theme carries), and a doc-page-specific suite covering the
  sidebar's grouping, current-page highlight, breadcrumb and the code-block promotion.
  Zero client JavaScript, zero literal colour (test), WCAG AA computed in both schemes, no
  new npm dependency.

### Patch Changes

- 1df80de: L25 (D5, a binding product rule: a gradient reads as the generic
  "AI-generated" look) — every `linear-gradient()`/`radial-gradient()` and
  every decorative `backdrop-filter`/`filter: blur()` is removed from the five
  themes this worktree owns (`theme-saas`, `theme-blog`, `theme-restaurant`,
  `theme-association`, `theme-docs`). This completes the sweep started by the
  A0e changeset, which covered `canonical`, `ecommerce`, `entreprise`,
  `magazine` and `portfolio`.
  
  Each removal is a deliberate flat replacement, not a hole:
  
  - **Hero backdrop** (`theme-saas`): two blurred mesh-gradient halos behind
    the hero become two crisp flat geometric accents instead — a solid
    quarter-circle disc behind the copy and a solid offset panel behind the
    media frame, in the same accent tones, with no blur.
  - **Card and hero-frame borders** (`theme-saas`): the shared "faint gradient
    border" trick (a transparent border painted from a second gradient
    background layer, used by pricing tiers, testimonials, quotes, figures,
    panels and list rows, plus the hero media frame) becomes a single flat
    hairline border colour-mixed from the accent and line tokens — still
    reads as "tinted at the edge", never a wash.
  - **Highlighted pricing tier** (`theme-saas`): the accent-to-transparent
    gradient border on the featured plan becomes a flat, thicker
    (`2px solid var(--cg-accent)`) border — still visually distinct from the
    regular tier and from the impact band's own full-fill register.
  - **Impact band** (`theme-saas`, `statCounter` block): a diagonal
    `linear-gradient` fill becomes a flat solid `var(--cg-accent)` fill.
  - **FAQ plus mark** (`theme-saas`, `theme-blog`): two
    `linear-gradient(currentColor, currentColor)` layers standing in for a
    cross — already flat in effect, but literally a gradient function — are
    replaced by a single solid `background: currentColor` clipped with
    `clip-path` into the same cross shape (the same technique already used by
    `theme-entreprise`).
  - **Hero scrim** (`theme-restaurant`): a three-stop `linear-gradient` fade
    from opaque to transparent over the hero photograph becomes a single flat
    semi-transparent veil (`--cg-scrim`, retuned to 55%/62% light/dark) —
    the hero's content is centred over the whole image, not pinned to the
    bottom, so contrast needs to hold everywhere in the frame, not just near
    a caption. `--cg-scrim-soft` (only ever used as the gradient's other
    stop) is removed as now-dead.
  - **Hero halo "mat"** (`theme-association`): a blurred `radial-gradient`
    glow behind the hero photo becomes a flat accent-soft "mat" — solid
    colour, crisp rounded-rectangle edge, like coloured card stock peeking
    out from under a framed print.
  - **Sticky header** (all five): `backdrop-filter: saturate(...) blur(...)`
    frosted-glass headers become fully opaque flat panels
    (`background: var(--cg-canvas)`), still separated from the page by the
    existing hairline border. `theme-docs` had only this one blur to remove.
  
  No colour, spacing, radius or duration token changes beyond the scrim
  retuning above; every replacement still resolves entirely from the skin
  (zero literal colours, checked by each theme's own `isolation.test.ts`,
  which now also asserts zero `gradient()` and zero decorative blur across
  every stylesheet and every `.ts` file under `src/render/` — none of the
  five themes' render sources had any to begin with). Dark mode is
  unaffected — every flat fill above is a skin token, so it repaints
  correctly in both schemes without further changes.
  
  Verified per theme: `typecheck` and the full test suite (theme-saas 265,
  theme-blog 212, theme-restaurant 223, theme-association 234, theme-docs
  218 — all green, two tests higher than before per theme, for the two new
  D5 assertions). A scaffolded `saas` blueprint site (the worst offender —
  nine gradients, two blurs) was built, served, and inspected live in a
  browser in both light and dark mode: the hero's flat disc-and-panel
  backdrop and the flat plus-mark FAQ icons read as deliberate geometric
  elements, not a hole where a glow used to be.
- Updated dependencies [4335296]
- Updated dependencies [722fc6b]
- Updated dependencies [7a59646]
- Updated dependencies [562c9c1]
- Updated dependencies [a15b1ae]
- Updated dependencies [befad6d]
- Updated dependencies [a915e1a]
- Updated dependencies [86fc9cf]
- Updated dependencies [54409f3]
- Updated dependencies [a6530f6]
- Updated dependencies [1995d35]
- Updated dependencies [4335296]
- Updated dependencies [05f9e29]
  - @cogenta/blocks@1.0.0
  - @cogenta/theme-kit@0.2.0
  - @cogenta/render@0.2.0
