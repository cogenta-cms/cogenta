# @cogenta/theme-blog

## 0.8.5

### Patch Changes

- Updated dependencies [[`659bf4b`](https://github.com/cogenta-cms/cogenta/commit/659bf4b37eeeb30ab716e5e544c7d2869239cea4), [`b1c2c3a`](https://github.com/cogenta-cms/cogenta/commit/b1c2c3a2e5f9ec07973452140e6f4042ea574954)]:
  - @cogenta/render@0.6.9
  - @cogenta/theme-kit@0.10.1

## 0.8.4

### Patch Changes

- [#75](https://github.com/cogenta-cms/cogenta/pull/75) [`684cbde`](https://github.com/cogenta-cms/cogenta/commit/684cbdefdd6afdb1d05349af8358c52a7ecc6949) Thanks [@georgesmomo](https://github.com/georgesmomo)! - A term archive page honours `TermArchiveInput.showEntries` (contract D `theme@1.11`): when the site owner chose a page that shows only the sub-terms, the theme draws neither the entry list, nor the "nothing is filed here" message, nor the pager. A host that does not set the field gets the page it always got.
- Updated dependencies [[`684cbde`](https://github.com/cogenta-cms/cogenta/commit/684cbdefdd6afdb1d05349af8358c52a7ecc6949)]:
  - @cogenta/theme-kit@0.10.0
  - @cogenta/blocks@1.2.7
  - @cogenta/render@0.6.8

## 0.8.3

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.2.6
  - @cogenta/render@0.6.7
  - @cogenta/theme-kit@0.9.4

## 0.8.2

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.2.5
  - @cogenta/render@0.6.6
  - @cogenta/theme-kit@0.9.3

## 0.8.1

### Patch Changes

- [#69](https://github.com/cogenta-cms/cogenta/pull/69) [`e2c2c8e`](https://github.com/cogenta-cms/cogenta/commit/e2c2c8ecec5e631b03790924f1159ef47ee903e8) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Show entry thumbnails in the "Read next" band after an essay on wide screens too. They were hidden there from 64rem up, so a related-entries widget with "Show the thumbnail" on displayed none on desktop. On the text line the thumbnail now sits before the title, at 6rem and 3:2; the widget's own setting still turns it off.

## 0.8.0

### Minor Changes

- [#67](https://github.com/cogenta-cms/cogenta/pull/67) [`32ed90c`](https://github.com/cogenta-cms/cogenta/commit/32ed90c53317bb2938e5df3c9834614ec21e4844) Thanks [@georgesmomo](https://github.com/georgesmomo)! - The front (an untitled grid listing) is now a news mosaic when its lead story has a picture: the lead and four tiles, each picture over a flat ink band carrying the topic as a chip, the headline and the date. The lead picture is the page's first paint (eager, high priority), and a page that opens on the front keeps its title for screen readers and search engines without printing it above the stories.
  
  Fixes: a hero with a picture no longer grows taller than the screen with a long headline (the picture sets the height, the headline is sized for its column); a list row's picture frame no longer stretches to the row's height; a rail with a single story sets its picture beside the words instead of full width.

## 0.7.2

### Patch Changes

- Updated dependencies []:
  - @cogenta/blocks@1.2.4
  - @cogenta/render@0.6.5
  - @cogenta/theme-kit@0.9.2

## 0.7.1

### Patch Changes

- [#51](https://github.com/cogenta-cms/cogenta/pull/51) [`888ad6c`](https://github.com/cogenta-cms/cogenta/commit/888ad6cb175db45f122b31b06257857ee870ea10) Thanks [@georgesmomo](https://github.com/georgesmomo)! - The Cogenta mark in the footer is drawn in the panel's foreground colour. The artwork is dark blue and the footer is an ink panel in both schemes, so in dark mode it was nearly invisible.

- [#49](https://github.com/cogenta-cms/cogenta/pull/49) [`f8d694c`](https://github.com/cogenta-cms/cogenta/commit/f8d694c61833be5659ecd47bd65c915d9194c354) Thanks [@georgesmomo](https://github.com/georgesmomo)! - A long channel name in the section bar ("Cloud & DevOps") no longer breaks over two or three lines on a phone; the bar scrolls sideways instead, as designed.
- Updated dependencies []:
  - @cogenta/blocks@1.2.3
  - @cogenta/render@0.6.4
  - @cogenta/theme-kit@0.9.1

## 0.7.0

### Minor Changes

- [#45](https://github.com/cogenta-cms/cogenta/pull/45) [`9178b5c`](https://github.com/cogenta-cms/cogenta/commit/9178b5c4ab793c5f17f10c74350f30034e1b208a) Thanks [@georgesmomo](https://github.com/georgesmomo)! - A site published in several languages is bilingual for real. Scaffolded with locales `fr,en` (default `fr`), every blueprint now serves its routed collections under a locale prefix: the default language at its usual addresses, the other at `/en/…`, including its own home page at `/en/`. The blog blueprint also ships its English words as translations of its French pages and essays, with their own navigation, settings and widgets. Lists on a page (`collectionList`, latest, related, popular, archives, subject counts) show the entries of the page's own language. `theme@1.10` (additive) adds `ChromeInput.languages` and `renderLanguageSwitcher` to `@cogenta/theme-kit`, and `ChromeInput.homeHref` is now the language's home (`/en/`) on a page in a language served under a prefix; the blog theme draws the switcher in its header.
  
  `buildPath` accepts `{ defaultLocale }`, and every caller that names a public address now passes it: links, preview links, MCP and agent redirect targets, menu entries, content-webhook `path` and slug-change redirect origins all drop the default-locale prefix on a localised route (a redirect is recorded from `/blog/old`, not `/fr/blog/old`; a webhook carries `/blog/post`, not `/fr/blog/post`). Single-language sites, and collections not routed by locale, are unchanged.
  
  A site scaffolded before this keeps its schema (ADR-0010, ADR-0023: the schema is never rewritten by a server or a bootstrap). The new operator command `cogenta schema localize-routes` (dry run unless `--write`) brings `cogenta.schema.mjs` to the same routing and prints the 301 redirects the move needs; run it on a development copy, commit the file, deploy it. Other themes do not draw the switcher yet.

- [#48](https://github.com/cogenta-cms/cogenta/pull/48) [`b32a6bd`](https://github.com/cogenta-cms/cogenta/commit/b32a6bd051ab887f8f14507693abccf34ee655e8) Thanks [@georgesmomo](https://github.com/georgesmomo)! - `@cogenta/theme-blog` is redesigned from a quiet literary notebook into a technology and science magazine. A neutral paper, an ink that is almost black and one vermilion accent; Sofia Sans Condensed to headline, Hanken Grotesk to read and Geist Mono to count (three self-hosted OFL families, 203 KiB in all instead of 425 KiB, served by `/_cogenta/fonts/blog/…`). No gradient, no shadow, no client script.
  
  The masthead is the one sticky element (name, language switcher, light/dark control and the header action as the one filled button) with the header menu set under it as a section bar that scrolls sideways on a narrow screen: no menu to open. The footer is a solid ink panel with the invitation, the feed and the name set across the page. Every block of contract B is restyled: `hero` is a lead story (picture and ink panel, fetched first and never animated), `collectionList` gets six forms chosen from the layout, the title and `variant.background` (index, river with timestamps, numbered list on a muted background, front, rail, strip), `featureGrid` becomes a row of ruled channels, `cta` a newsletter band, `quote` a pull quote on a solid band. The article has a topic label, a headline in condensed type, a standfirst, a byline, a wide lead picture and a 62ch reading column; term pages open on an ink band. Motion is CSS only and behind `@supports (animation-timeline)`: items settle in by position (never by opacity, so a capture or an audit sees every word), a section rule draws itself in, the masthead sheds its rule and shrinks its name by scroll; the picture zoom is a hover on a pointer device, and `prefers-reduced-motion` removes all of it.
  
  The theme owns its three typefaces and uses the skin's font stacks only as their fallback, so a site updated from the previous release (whose `theme.tokens.json` still names Literata and Figtree and whose home page is stored in its database) keeps rendering: every stored block is drawn (`index` and the old digest become the river, the titled grid the rail, the carousel the strip) and only the palette stays as the site chose it. Re-apply the theme's skin to get the new palette. Contract D is unchanged (`theme@1.10`).
  
  `@cogenta/starters`: the blog blueprint's starting skin and home composition follow the theme (lead story, river, pull quote, rail, a numbered "read these first" list on a muted background, channels, newsletter band), and its header menu opens with one link per subject, which the theme sets as a topic bar, in each language. Existing posts and copy are unchanged. `@cogenta/render`: `SELF_HOSTED_FAMILIES` now lists Hanken Grotesk and Sofia Sans Condensed and no longer lists Figtree and Literata, which no built-in theme bundles any more (a skin that names them falls back to the next family of its stack unless remote web fonts are on).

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

- Updated dependencies [[`96b7dd8`](https://github.com/cogenta-cms/cogenta/commit/96b7dd84544b24b938ef812e3ee5bf892770241e), [`d1231ec`](https://github.com/cogenta-cms/cogenta/commit/d1231ecea97b3b472a78bef07931e32fedcde900)]:
  - @cogenta/theme-kit@0.8.0
  - @cogenta/blocks@1.2.0
  - @cogenta/render@0.6.1

## 0.6.0

### Minor Changes

- [`95fdc8d`](https://github.com/cogenta-cms/cogenta/commit/95fdc8df7d3105bcfdcae7ab060246866a78dae9) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Bring the blog theme to the same completeness as `@cogenta/theme-magazine`, in its own quieter register.
  
  `collectionList` now reads five forms from the block's own layout and title, the same
  discipline `@cogenta/theme-magazine` already keeps: `list` untitled stays the theme's
  signature year-grouped **index**, unchanged; `list` titled is a new ungrouped **digest**
  for a curated shelf; `grid` untitled is a new **front** (a lead essay with its picture
  and standfirst, a row of secondaries underneath); `grid` titled is a new **rail** (a
  lead beside a column of briefs); `carousel` is a new **strip** (essays side by side,
  scrolling on a narrow screen). The taxonomy-term archive page is rewritten to the same
  front composition instead of a flat chronological list, so a subject page reads as
  another chapter of the same publication.
  
  A new shared `Story` card (`renderStory`, `storyFromEntry`, `storyFromArchive`) backs
  every form: a small-caps topic, a serif headline, margin-style dates — blog's own
  register, not a copy of magazine's red kicker and display sans. `entryTopic` reads a
  plain-text field (`topic`/`kicker`/`category`/`subject`/`section`), never the
  `category` taxonomy relation, which stores an id a reader can't be shown.
  
  The essay body gains a drop cap (`initial-letter`, guarded by `@supports`) on the
  opening paragraph — a typographic enhancement already used by `@cogenta/theme-magazine`,
  newly available here because a `richText`-only body is unambiguously a single opening
  block.

- [`e99ffe1`](https://github.com/cogenta-cms/cogenta/commit/e99ffe1c74bf67c16fd3027046e0d104bc61a187) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Give the blog theme three visual moments it was missing, in its own quiet register.
  
  The theme read as flat next to `@cogenta/theme-magazine` and `@cogenta/theme-entreprise`:
  every section shared the same restrained treatment, and its ink-blue accent colour never
  appeared outside a link hover. Three changes, none touching a theme this size hasn't
  already proven elsewhere:
  
  - **A full-bleed hero.** With a picture, the essay opens the way its own printed edition
    would — the photograph fills the page edge to edge, title and standfirst set on it in
    a flat, uniform tint (`color-mix`, never a gradient, per the studio charter), exactly
    the technique `@cogenta/theme-entreprise` already uses for the same purpose.
  - **Bolder section heads.** `From the archive`, `Latest` and the rest now set their
    title at heading size and semibold weight over a heavier rule, the same confidence
    `@cogenta/theme-magazine`'s own section heads keep, instead of reading like another
    paragraph.
  - **A visible accent.** The small-caps topic label — on a story card, a term archive,
    and an essay's own header — is now set in the theme's ink-blue accent by default,
    not only on hover: the same "kicker always coloured" signature `@cogenta/theme-magazine`
    keeps with red, kept here in blog's own quieter hue.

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

### Patch Changes

- [`f79ec2a`](https://github.com/cogenta-cms/cogenta/commit/f79ec2a030913982fcd521fab2603dda84bbf81d) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Fix a real layout bug in the rail form: a dead run of the page under a short lead.
  
  `.cg-rail`'s lead and column shared one CSS Grid row, so the row was always exactly as
  tall as whichever side had more to show — `align-items` cannot shrink a grid track,
  only reposition a shorter item within it, so a lead with no picture and a short excerpt
  left a blank column-height of empty page under it whenever the column beside it ran
  longer. Two changes: the rail now lays its two columns out with flex (independent
  heights, not a shared track) using the same `--cg-col`/`--cg-col-gap` tokens the page's
  own subgrid is built from, so the columns still land on the exact same lines; and the
  column's own items drop their standfirst (a headline and a date, the way a rail of
  links reads elsewhere on this theme), which was the larger source of the height
  mismatch to begin with.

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

- [#28](https://github.com/cogenta-cms/cogenta/pull/28) [`1438b68`](https://github.com/cogenta-cms/cogenta/commit/1438b68e37d29a0b798f8849382f75bf6de9f07c) Thanks [@georgesmomo](https://github.com/georgesmomo)! - The featured essay's "read" link is now pale like the rest of the hero text instead of dark ink on the photograph, the photograph's tint is a little stronger so the standfirst stays legible over a pale subject, and quotations on a French page use « guillemets » with a no-break space inside them.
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

- [`e0639e3`](https://github.com/cogenta-cms/cogenta/commit/e0639e35c80f7f2d2731baab02767ab9f3534148) Thanks [@georgesmomo](https://github.com/georgesmomo)! - The Blog theme is redesigned as a personal publication made for reading:
  Literata for everything a reader reads (titles, essays, standfirsts,
  quotations, at the optical size drawn for each size) and Figtree for
  everything a reader uses (navigation, dates, labels, buttons), on a warm paper
  with a warm near-black ink and one ink-blue accent kept for links.
  
  What changes on a site:
  
  - The page is a twelve-column grid with a margin: dates, years, labels and
    attributions sit in the first three columns, and every block starts its text
    on the same line.
  - A `collectionList` in the `list` layout becomes an editorial index: the date
    in the margin, the year once at the head of each year, the title and
    standfirst, and a picture only for the entries that have one. The `grid` and
    `carousel` layouts become a ruled shelf. A taxonomy archive uses the same
    index.
  - An entry with a date, a standfirst, a cover or terms is set as an essay: the
    topic, date and reading time in the margin beside a large title, the cover
    at 3:2, a 68-character reading column with pull quotes, captioned figures
    and a small-capitals `h4` for notes, and the terms it is filed under at the
    end. A reading time under two minutes is no longer shown.
  - `featureGrid` is drawn as a table of contents without icons, `cta` as an
    invitation between two rules, `faq` with its title held in the margin, and
    the other blocks in the same register. Comments get baseline form fields.
  - The header no longer sticks to the top of the window, its call to action is
    an outlined control, and the mobile menu is a CSS-only panel. The footer is
    a short colophon with the copyright year and real social icons.
  - The dark palette is redesigned on warm ink surfaces, and photographs are
    dimmed slightly on ink. No shadow, gradient, pill or scroll animation
    remains; transitions are capped at 150 ms.
  
  Class names are new throughout, so custom CSS written against the previous
  markup needs updating. An existing site keeps the fonts and colours of its
  current skin until that skin is updated: the theme reads both from the skin,
  so copy this theme's `tokens.json` into the site's `theme.tokens.json` (or set
  the skin's serif to Literata and its sans to Figtree) to get the new
  typography and palette.

- The blog theme now sets widget areas in its own register (contract D `theme@1.6`): it declares `widgetAreas`, so footer widget columns sit inside its colophon between the navigation and the legal line, and a new `widgets.css` puts the host's sidebar layout on the theme's twelve-column grid. On a wide screen the content keeps nine columns, so the margin and the text line stay exactly where they are on every other page, and the sidebar takes the last three; below that width the sidebar follows the content in as many columns as fit. Widgets use the theme's own type (small-capital labels on an ink rule, titles in the text face, hairlines between rows, fields drawn as baselines), and related entries after an essay are set like the index, with the date in the margin. The `blog` blueprint now seeds a sidebar (about, search, recent posts, subjects with counts, tags, posts by year) on posts, subject and tag archives, date archives and search results, plus a "Further reading" list under each post.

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

- [`74b05dc`](https://github.com/cogenta-cms/cogenta/commit/74b05dc34d5dcaac3c87c92a7735246e3c68aaa2) Thanks [@georgesmomo](https://github.com/georgesmomo)! - Wire the manual light/dark/system toggle (`renderThemeToggle`, `@cogenta/theme-kit`) into the header, after both the desktop and mobile nav. Fix a real layout bug found while verifying it: `.cg-prose` (the reading column every article and static page uses) never cleared a preceding floated `mediaFigure` (e.g. an "About" page's aligned author photo), so the auto-centered column could wrap unpredictably beside the float instead of starting clear below it.

### Patch Changes

- Updated dependencies [[`e6e0c55`](https://github.com/cogenta-cms/cogenta/commit/e6e0c55fcd5750d9b537825b454653a96cafcb61)]:
  - @cogenta/theme-kit@0.3.0
  - @cogenta/blocks@1.0.1
  - @cogenta/render@0.2.1

## 0.2.0

### Minor Changes

- 06d7c1d: Add `@cogenta/theme-blog`, a reading-first personal/professional blog theme built on
  the `@cogenta/theme-kit` contract (`theme@1.4`) every theme implements against (L25).
  
  A masthead, not a marketing template: a magazine-cover hero for the featured post,
  serif reading typography (Fraunces for display headings, Source Serif 4 for the
  running text, Inter Tight for UI/meta), an image-forward "Latest" grid (3/2/1 columns
  at 1280/768/360), an editorial "From the archive" list with small thumbnails, a sticky
  header with a zero-JavaScript `<details>` disclosure for the mobile nav and a second,
  always-native `<nav>` shown in its place from `56rem` (a closed `<details>`'s
  non-summary content cannot be forced to lay out by an author `display` override in
  current Chrome — verified against a real browser — so one panel cannot serve both
  breakpoints), and a three-column footer (brand + tagline, nav, social links + credit).
  
  All seventeen contract-B blocks get their own layout — never a recolour of another
  theme. `renderEntryHeader`/`entryImage`/`renderSocialLinks`/`renderIcon` (theme@1.4) are
  used throughout: a post page shows its taxonomy terms as an eyebrow, byline, reading
  time and 16:9 cover; every card shows its entry's cover image when one is set. Zero
  client JavaScript, zero literal colour in CSS (verified by test), a genuine dark mode
  ("deep ink", never inverted grey) designed with `light-dark()`/`oklch(from …)`, WCAG AA
  contrast computed by test in both schemes, 210 tests. No new npm dependency (fonts via
  Google Fonts `@import`, as every other Cogenta theme already does).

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
