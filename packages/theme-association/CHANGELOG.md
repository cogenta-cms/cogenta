# @cogenta/theme-association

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

- [#28](https://github.com/cogenta-cms/cogenta/pull/28) [`f00061a`](https://github.com/cogenta-cms/cogenta/commit/f00061af8cdc99ec2b71769912a880d5da531260) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Make the association theme read right in French.
  
  A time of day now reads "18 h 30" (unbreakable spaces) on a French site instead of the
  platform's "18:30"; quotations under `lang="fr"` are drawn with « guillemets » and a
  no-break space inside; and in the footer, an odd last column of links takes the whole row on a
  phone instead of leaving half of it empty.

### Patch Changes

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

- [`34fc60c`](https://github.com/cogenta-cms/cogenta/commit/34fc60ce348c28ddc1f496099bcc77b6f85a03e9) Thanks [@georgesmomo](https://github.com/georgesmomo)! - The Association theme is redesigned for a neighbourhood charity people trust
  with their food, their children's homework and their Saturday mornings.
  Bricolage Grotesque sets what a visitor reads first (the statement of the
  cause, titles, figures, dates, quotations), with its optical size following the
  font size and its width axis narrowing the largest sizes; Source Sans 3 sets
  running text, navigation, times and places. The page is warm paper and a
  green-black ink. One deep green is the organisation's own colour (links,
  figures, bars, the filled button, the footer band), and one signal yellow is
  kept for the donation ask: the header action, the hero's first action and the
  call-to-action band. Corners are square on photographs and softened by a hair
  on buttons. Light follows the visitor's setting; the dark palette is designed
  (a deep green-black ground, a pale sage for the green, the same yellow).
  
  What changes on a site:
  
  - The header is one row under a hairline: the organisation's name or logo, the
    pages in words, the header action as the yellow button, and the light/dark
    control. On a phone the donation button stays in the row, and the pages open
    from a "Menu" button (CSS only) as a full-height panel of large links with
    the tagline under them. The footer is the green band: name, tagline, the
    footer note with its line breaks kept (a registered charity number, an
    address, a telephone number), social profiles with their names, the footer
    menu in columns (an unlinked menu item starts and names a column), and the
    copyright line.
  - A `hero` shows the photograph across the whole window. The statement of the
    cause is set on a sheet of the page's paper that rises into the bottom of
    the photograph, with the subtitle and the actions beside it. Text is never
    laid over the picture.
  - A `collectionList` whose entries all carry a date (`startsAt`, `start`,
    `date` or `eventDate`, with `endsAt` or `end`) is a calendar in date order:
    a typographic date block (month, day, weekday), the title, the hours and the
    place, the summary, and the `cost` when there is one. Entries with pictures
    are alternating rows of picture and words in a `list` (with `schedule`,
    `location`, `address` and `audience` when the entry has them) and photo cards
    in a `grid`; anything else is a ruled index. A list never shows the page it
    is on.
  - An entry page uses contract D `theme@1.5` fields. An event opens on a large
    date block with the year, its title and summary, and its practical details
    (when with the hours, where with the street address, cost, booking), then
    its photograph. Any other entry with details or a picture (a programme)
    opens on its title, summary and details with the photograph beside or under
    them. Contacts that are email addresses or telephone numbers become links.
    Times are read in UTC, as stored, and written the way the charity's copy
    writes them: "6pm to 7.30pm" for a locale whose clock is twelve-hour, "18:30"
    for one whose clock is twenty-four-hour, chosen from the page locale through
    `Intl`. A host older than `theme@1.5` gets a
    plain page header.
  - `stats` items are figures with their sentence of context; `stats` and
    `statCounter` items that are percentages adding up to a whole are drawn as a
    breakdown with a bar each. A `cta` is the yellow ask band, and when its text
    lists gifts sentence by sentence ("£5 a month buys the bread for one
    Thursday.") the amounts are set beside what they pay for; with the
    `background` variant it is a quieter band on the paper's darker stock.
  - `featureGrid` items with icons are ruled columns; without icons they are
    numbered steps. `testimonial` sets the person's portrait at 4:5 beside their
    words, `quote` is large with a hanging opening mark, `faq` prints every
    answer in two columns, `accordion` is a list of details rows, `pricingTable`
    is ruled columns of giving levels, `logos` and `logoStrip` set partner marks
    in one ink (inverted in the dark), `gallery` composes one, two, three, four
    or more pictures without gaps, and `embed` is a short notice card that
    contacts no third party before consent.
  - Every block renders in full on load. The fade-in on scroll is gone, and so
    are gradients, shadows, halos, pill badges, icon tiles, hover lifts and
    keyframes; transitions are capped at 150 ms.
  
  Class names are new throughout, so custom CSS written against the previous
  markup needs updating. An existing site keeps the fonts and colours of its
  current skin until that skin is updated: the theme reads its typefaces and
  palette from the skin, so copy this theme's `tokens.json` into the site's
  `theme.tokens.json` (or set the skin's serif to Bricolage Grotesque, its sans
  to Source Sans 3 and its accent to `#1d5b3e`) to get the new typography and
  palette.

- `@cogenta/theme-association` sets widget areas (`theme@1.6`) in its own register. It exports `widgetAreas` (`sidebar`, `content-after`), places footer widget columns on its green band under the menu and above the legal line, and ships `styles/widgets.css`. That sheet sets the shared sidebar layout as a noticeboard side column: every widget opens on the heavy ink rule the calendar uses, lists sit between hairlines with square photographs, and an ask sits on the paper band with the green button. The yellow stays reserved for the header's donation ask. Beside the side column, an event keeps its date and details and a programme keeps its portrait. A footer with no widgets renders byte for byte as before. Rules that read a direct child of `<main>` also match inside the layout's content column. Search results now set titles in the display face and summaries in the text face, and the search field and its button share one height.
  
  The `association` blueprint seeds its side column. An event page shows the four weekly programmes and a call to volunteer. A programme page shows the ask to keep it free and the advice sessions at the hall. Search results show the ask and the programmes. The home page and site pages keep their full width.

### Patch Changes

- Widget areas on the public site (L30). `cogenta serve` resolves the widgets of every page it renders (entries, term and date archives, search, forms), decides their visibility for the real request, reads their data through the permission-checked gateway, and either hands them to a theme that places them itself (`widgetAreas` export, contract D `theme@1.6`) or places them around the theme's output. It mounts `/api/widgets`, serves date archives at `/archive/{collection}/{year}/{month}`, follows widget dropdowns through `/_cogenta/go` (same-site paths only), includes widgets in backups and clears them on a sample-data reset. Headings of running text now carry an `id`, so a table of contents can link to them.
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

- [`87ae89a`](https://github.com/cogenta-cms/cogenta/commit/87ae89ab5e3fdb5197da821ffedc53a2471349db) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Wire the manual light/dark/system toggle (`renderThemeToggle`, `@cogenta/theme-kit`) into the header. Fix a real layout bug found while verifying it: `.cg-impact__items`'s fixed `repeat(4, 1fr)` desktop column count, reused by an event's own "When / Where" panel (only two items), left two ghost columns of empty space — switched to `repeat(auto-fit, minmax(9rem, 1fr))` so two items stretch to fill the row exactly as four items already did.

### Patch Changes

- Updated dependencies [[`e6e0c55`](https://github.com/cogenta-cms/cogenta/commit/e6e0c55fcd5750d9b537825b454653a96cafcb61)]:
  - @cogenta/theme-kit@0.3.0
  - @cogenta/blocks@1.0.1
  - @cogenta/render@0.2.1

## 0.2.0

### Minor Changes

- 8a13e08: New theme package (L25, Phase 1): a warm, human theme for a nonprofit or
  community group — Nunito + Source Sans 3, a deep-green accent on a light
  warm off-white ground, a genuine dark mode (forest green, not an inverted
  grey), generously rounded cards and buttons. Implements all seventeen
  `blocks@2.0` vocabulary blocks, `theme@1.4` chrome (tagline, social links,
  footer note, header action), a term archive, zero client JavaScript, zero
  literal colour (every value derives from the skin's own tokens), WCAG AA
  contrast verified in both colour schemes. 232 tests.
  
  Ships alongside the `association` blueprint (`create-cogenta`), which
  activates this theme by default, seeds an `event` collection with six
  future-dated demo events (each carrying a "When / Where" panel) and six
  content pages, and renders procedural demo visuals (hero backdrop, event
  covers, a gallery, a volunteer avatar, partner marks) through the real
  media pipeline.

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
- a915e1a: Fixes from the final live review of every scaffolded blueprint (L25): the association
  theme's event cards stack their cover over a date + text row and never exceed three
  columns (a fourth column broke every word in two); embed placeholders name the provider
  ("Open on YouTube", "Open the original") instead of printing its raw id; cover art walks
  its flat families by seed so consecutive covers never repeat; the magazine front page no
  longer opens on the same story twice.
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
