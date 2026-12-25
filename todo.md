# TODO: Class-based includes + React admin app + shortcode builder (target: 1.1.0)

Three pieces of work, in this order:

1. Convert `includes/` to **WordPress-style class files** (`class-cpt.php`), with shared helpers in `includes/functions.php` (section 3).
2. Move the plugin's admin screens into **one React app** (section 6).
3. Add a **shortcode builder** that saves slider instances in a **custom database table**. Each saved instance is used with `[uts id="5"]` (sections 4–5).

> Status: planned for **1.1.0**. 1.1.0 is not published yet (the `Release 1.1.0` commit exists locally but nothing is pushed), so this work becomes part of it. Until it is done, 1.1.0 has the PHP Getting Started page, the React Settings page and the static live preview. Those are working and tested, and act as the fallback if this work slips.

---

## 1. Goals

- Cleaner PHP: one class per file in `includes/`, repeated code in one place (`functions.php`).
- One admin experience: **Getting Started**, **Shortcode Builder** and **Settings** share a header and switch without page reloads.
- Users create named sliders ("Homepage slider", "Pricing page grid") in the builder, preview them live, and paste `[uts id="5"]`.
- Changing a saved slider updates every page that uses its shortcode.
- Existing shortcodes keep working: `[uts]`, `[uts type="grid"]` and so on.

## 2. Non-goals (for 1.1.0)

- Gutenberg block (planned for later; it can reuse the builder's preview and controls).
- Import/export of builder instances.
- Per-instance custom CSS.
- A PHPUnit test suite. The WP-CLI test scripts stay the safety net.

---

## 3. PHP: class-based `includes/` (do first)

Convert every file in `includes/` to one class per file, using WordPress-style names (`class-cpt.php`). Code that is needed in more than one place moves to `includes/functions.php`. **No behavior change for users.** Do this before the builder, so the new database and REST code is written as classes from the start.

### Rules

- **One class per file**, named `class-{name}.php`. The class name is the file name without `class-`, with words capitalized and joined by underscores (`class-admin-columns.php` → `Admin_Columns`).
- **Namespace `UTS`** in every class file, so short names like `CPT` or `Menu` can't clash with other plugins (see open decision 6).
- **No autoloader or Composer.** The main plugin file keeps `require_once`-ing each file, as it does now.
- **PHP 5.6 compatible:** no scalar/return type declarations, typed properties, `??`, `??=` or arrow functions. Namespaces, closures, `::class` and `[]` arrays are fine.
- **Every file** starts with `namespace UTS;` (class files) and the `defined( 'ABSPATH' ) || exit;` guard.
- **Hooks:** each class has a `register()` method containing all its `add_action()`/`add_filter()` calls, with callbacks as `array( $this, 'method' )`. Constructors never add hooks. `UTS\Plugin` creates each class once and calls `register()`.
- **Docblocks:** keep `@since` and `@author Monzur Alam` on classes and public methods.
- **Unchanged:** hook and filter names (`uts_settings_schema`, `uts_slider_config`, `uts_getting_started_video`), option names, the `uts` shortcode tag, CSS classes, REST routes and HTML output.

### File mapping

| Current file | New file | Class | Responsibility |
|---|---|---|---|
| (new) | `includes/class-plugin.php` | `UTS\Plugin` | Bootstrap: creates the classes below and calls `register()`; activation/deactivation callbacks |
| `includes/cpt.php` | `includes/class-cpt.php` | `UTS\CPT` | `uts` post type + `uts_category` taxonomy |
| `includes/assets.php` | `includes/class-assets.php` | `UTS\Assets` | Register `build/` entries, frontend/admin enqueue, conditional loading |
| `includes/settings.php` | `includes/class-settings.php` | `UTS\Settings` | Schema, defaults, sanitize, `register_setting` |
| `includes/shortcode.php` | `includes/class-shortcode.php` | `UTS\Shortcode` | `[uts]` handler, CSS variables, Swiper config |
| `includes/metabox.php` | `includes/class-metabox.php` | `UTS\Metabox` | "Client Additional" metabox + save |
| `includes/admin-columns.php` | `includes/class-admin-columns.php` | `UTS\Admin_Columns` | Photo / Position & Company / Order columns, "Without photo" view |
| `includes/menu.php` | `includes/class-menu.php` | `UTS\Menu` | Submenu pages, shared admin header, activation redirect |
| `includes/getting-started.php` | `includes/class-getting-started.php` | `UTS\Getting_Started` | Getting Started page (until it moves to React in section 6), setup status |
| (new) | `includes/functions.php` | — | Shared helpers and the public API (below) |

The old files are deleted once their class works.

### `includes/functions.php`: shared helpers

Small, stateless functions that several classes (and themes/snippets) use. All keep the `uts_` prefix and a `function_exists()` guard.

- **Public API:**
  - `uts_get_settings( $key = null )` → `UTS\Settings`
  - `uts_shortcode( $atts )` → `UTS\Shortcode::render()`. It shipped in 1.0.1, so themes may call it.
  - `uts_setup_post_type()` → `UTS\CPT::register_types()`. It also shipped in 1.0.1.
- **Shared helpers** (currently used from more than one file):
  - `uts_link( $key )`: docs, support, review, GitHub and video URLs.
  - `uts_register_build( $handle, $entry )`: reads `build/*.asset.php`.
  - `uts_youtube_id( $url )`.
  - `uts_format_default( $value )`.
- **Admin view helpers** (repeated markup on the admin pages): `uts_card_open( $title, $extra )` and `uts_copy_field( $shortcode )`.
- Functions added during 1.1.0 development that aren't listed here become class methods. They were never released, so they need no wrappers.

### Tasks

- [x] **Snapshot first:** before changing code, save reference output with WP-CLI:
  - the HTML of `[uts]`, `[uts type="grid"]` and `[uts effect="fade" navigation="true"]`;
  - `GET /wp/v2/settings`;
  - the Getting Started page HTML;
  - the testimonial list columns;
  - the metabox (registration, form, save cases) and the admin menu (pages, Settings page, activation redirect), added before converting those files.

  After each converted file, the same script must produce identical output.
- [x] Create `includes/functions.php` and move the shared helpers listed above into it.
- [x] Create `includes/class-plugin.php`. The main plugin file then only has the header, the `UTS_*` constants, the `require_once` list, `register_activation_hook()`/`register_deactivation_hook()` pointing to `Plugin` methods, and `UTS\Plugin::instance()->boot()`.
- [x] Convert the files one at a time, in the order of the mapping table. After each one, run the snapshot script and the existing WP-CLI tests.
- [x] `uninstall.php` stays a plain script (it runs without the plugin loaded). Only its option names are shared with `UTS\Settings`.
- [x] Update the WP-CLI test scripts to call the classes or the `functions.php` wrappers. `tests/snapshot.php` finds callbacks by reflection, so it needed no changes; it covers 12 snapshot files.
- [x] Update `.claude/CLAUDE.md` → Conventions: classes in `class-*.php` under the `UTS` namespace, hooks in `register()`, shared helpers in `functions.php`. This replaces "procedural, no classes".

---

## 4. Data model

### Table `{$wpdb->prefix}uts_shortcodes`

| Column | Type | Notes |
|---|---|---|
| `id` | `BIGINT UNSIGNED AUTO_INCREMENT` | Primary key; used in `[uts id="…"]` |
| `title` | `VARCHAR(191) NOT NULL` | Shown in the builder list |
| `settings` | `LONGTEXT NOT NULL` | JSON. Only the keys that differ from the global settings, plus `category` |
| `status` | `VARCHAR(20) NOT NULL DEFAULT 'publish'` | `publish` / `draft` / `trash` |
| `author_id` | `BIGINT UNSIGNED NOT NULL` | `get_current_user_id()` |
| `created_at` | `DATETIME NOT NULL` | GMT |
| `updated_at` | `DATETIME NOT NULL` | GMT |

Indexes: `PRIMARY KEY (id)`, `KEY status (status)`.

- [x] `includes/class-db.php` (`UTS\DB`): `table()` and `install()` using `dbDelta()` (two spaces after `PRIMARY KEY`, as dbDelta requires).
- [x] Store the schema version in option `uts_db_version`. Run `DB::install()` on activation **and** on `plugins_loaded` when the stored version is older, because activation hooks don't run on updates.
- [x] `UTS\DB` methods (all queries via `$wpdb->prepare()`): `get( $id )`, `query( $args )`, `insert( $data )`, `update( $id, $data )`, `delete( $id, $force = false )`, `duplicate( $id )`, plus `count()` (per status, for the builder list). Add a public wrapper `uts_get_shortcode( $id )` to `functions.php`. Errors are `WP_Error` with an HTTP `status` (400/404), ready for the REST API.
- [x] Sanitize `settings` with `UTS\Settings::sanitize()`, keeping only the keys that were sent. Drop unknown keys and validate `category` as an existing term slug. (Done with a new `$partial` flag: `Settings::sanitize( $value, true )`; the default behavior is unchanged, confirmed by the snapshots.)
- [x] Cache with `wp_cache_get/set` (group `uts`) and invalidate on every write.
- [x] `uninstall.php`: drop the table and delete `uts_db_version` (plus `uts_settings` and `uts_activation_redirect`, as now). See open decision 2 about keeping data.
- [x] Keep-data setting (decision 2): option `uts_keep_data` (default on), Settings → Advanced toggle with a warning when off; `uninstall.php` keeps or removes the data per site. Stored as '1'/'0' (a saved boolean false reads back as null through `/wp/v2/settings`; caught in the browser and covered in `tests/rest.php`). `tests/uninstall.php`: never saved / on / off. Loops over every site on multisite (`get_sites()`); verified on this single site with backup/restore.
- [x] Keep PHP 5.6 compatible: no `??`, typed properties or arrow functions in PHP.

### Shortcode resolution

- [x] `UTS\Shortcode` gets an `id` attribute. The order of precedence is: **shortcode attributes > saved instance > global settings > schema defaults**.
- [x] Unknown, draft or trashed id: output nothing on the frontend, and an HTML comment `<!-- uts: shortcode 5 not found -->` for users who can edit.
- [x] Unit check: `[uts id="5" autoplay="false"]` overrides the instance's autoplay.
- [x] Tests: `tests/db.php` (48 checks: upgrade from 1.0.1, CRUD, sanitizing, cache, precedence, unknown/draft/trashed IDs, cleanup). The 12 snapshots still match.

---

## 5. REST API (`uts/v1`)

All routes need a `permission_callback`. Capability: `manage_options` by default, filterable through `uts_builder_capability`. `/preview` and `/status` need only `edit_posts`, so editors can still use Getting Started.

| Method | Route | Purpose |
|---|---|---|
| `GET` | `/shortcodes` | List (pagination, `search`, `status`) |
| `POST` | `/shortcodes` | Create |
| `GET` | `/shortcodes/(?P<id>\d+)` | Read one |
| `PUT/PATCH` | `/shortcodes/(?P<id>\d+)` | Update |
| `DELETE` | `/shortcodes/(?P<id>\d+)` | Move to trash (`?force=true` deletes permanently) |
| `POST` | `/shortcodes/(?P<id>\d+)/duplicate` | Duplicate |
| `POST` | `/preview` | Render `UTS\Shortcode` for given attributes (`edit_posts`). Port the code from commit `f66460a` (`includes/rest.php`) |
| `GET` | `/status` | Checklist data (`UTS\Getting_Started::setup_status()` + number of builder instances) |

- [x] `includes/class-rest.php` (`UTS\REST`) with JSON schemas for every route (`args` with `type`, `enum`, `minimum`/`maximum`). The `settings` schema is generated from `UTS\Settings::schema()`.
- [x] Return a consistent shape: `{ id, title, settings, status, shortcode: '[uts id="5"]', updated_at, author }`. (Also `created_at`; dates are RFC 3339; `author` is `{ id, name }`; `settings` is always a JSON object.)
- [x] WP-CLI test script covering 401/403/200 and validation errors (400), like the existing settings and shortcode tests. `tests/rest.php`: 76 checks. Also verified over real HTTP: anonymous → 401; logged in via `wp.apiFetch` in Chrome (create, list headers, preview, status, validation, delete); cookie without nonce → 401.
- [x] `/preview` renders draft instances (through the new `uts_shortcode_instance` filter) while the frontend keeps hiding them.

---

## 6. React admin app

### Structure

```
src/admin-app/
  index.js                 mount on #uts-admin-root, pick page from ?page=
  App.js                   header + tabs + current page; history.pushState navigation
  api.js                   apiFetch wrappers for uts/v1
  pages/
    GettingStarted.js      port of includes/class-getting-started.php
    Builder/
      List.js              table of instances: title, shortcode (copy), updated, actions
      Edit.js              controls + live preview + save
    Settings.js            move src/settings/App.js here
  components/
    Header.js              port of the UTS\Menu header
    Card.js, CopyField.js, VideoEmbed.js, Checklist.js, Guide.js, Preview.js
    Field.js               move from src/settings/components/Field.js
  fields.js                move from src/settings/fields.js (shared by Settings + Builder)
```

### Routing and menu

- [x] Keep the three WordPress submenu entries (`uts-getting-started`, `uts-builder`, `uts-settings`). Each loads the same app, which reads `?page=` to choose its screen. Direct links and bookmarks keep working.
- [x] Tab clicks use `history.pushState()` (no reload) and update the highlighted WordPress submenu item (`#adminmenu .current`).
- [x] Builder sub-routes go in the query string: `&view=edit&id=5` and `&view=new`.
- [x] Browser back/forward works (`popstate`).

### PHP side

- [x] `UTS\Menu` (`class-menu.php`): all three page callbacks print `<div id="uts-admin-root"></div>` plus a `<noscript>` message.
- [x] One `UTS\Menu` enqueue method that loads the `admin-app` build, `wp-components` styles, the frontend build (for previews), and `wp_set_script_translations()`.
- [x] Inline boot data (`window.utsAdmin`): `schema`, `settings`, `defaults`, `categories`, `links` (`uts_link()`), `user` (display name, capabilities), `version`, `status` (`UTS\Getting_Started::setup_status()`), `attributeDocs`.
- [x] Remove the page markup from `class-getting-started.php` after the port. Keep its `setup_status()` and `attribute_docs()` methods, and `uts_youtube_id()` in `functions.php`; the guide texts move to the React page, and the attribute descriptions are sent as `attributeDocs` boot data so they stay translatable in PHP.

### Pages

**Getting Started** (straight port of the current page)
- [x] Welcome + video (keep the click-to-load youtube-nocookie player; video URL from `links.video`).
- [x] Live preview with Slider/Grid/List tabs: render through `/preview`, then `window.utsSlider.init()`.
- [x] Checklist from boot data. Add a step: "Create a saved slider", linking to the builder. (Added as an optional step for users who can use the builder: decision 5.)
- [x] How-to guide, shortcode reference, resources sidebar.

**Shortcode Builder**
- [x] List: search, status filter, pagination, copy `[uts id]`, Edit / Duplicate / Trash, and an empty state with "Create your first slider".
- [x] Edit: title, the same controls as Settings (`fields.js`) plus Category. The live preview is debounced (300 ms) and earlier requests are cancelled with `AbortController`.
- [x] Show which values differ from the global defaults, with a "reset to default" link on each field.
- [x] Save, then show a success notice and a copy button for `[uts id="…"]`. Warn about unsaved changes on `beforeunload` and on in-app navigation.
- [x] "Where is this used?" Search post content for `[uts id="5"` and list the posts. (New route `GET /shortcodes/{id}/usage`, also shown in the trash/delete confirmation: decision 4.)
- [x] Editor top bar (sticky): `← Back` | name (new sliders are pre-filled with "UTS #N", the next ID) | status pill ---- `Save Draft` | `Save`. A name left as the pre-fill or emptied is saved as "UTS #{real id}" by the server (`DB::default_title()`, `DB::next_id()` = AUTO_INCREMENT, `status.next_title`).
- [x] New layouts: `masonry` (grid + JS row spans, reuses Columns) and `ticker` (CSS marquee, `ticker_duration` setting). Builder fields can be limited to layouts (`layouts` in `fields.js`); Getting Started preview has Masonry/Ticker tabs; snapshots `shortcode-masonry.html`, `shortcode-ticker.html`.
- [x] Card styles (`card_style`: classic default + modern, bubble, elegant, glass, dark; CSS-only) and star ratings (metabox `uts_rating` 1-5, `show_rating`, `star_color`, Rating column; no stars without a rating). Tests: `tests/rating.php`.

**Settings**
- [x] Move the existing React Settings app in unchanged; it only gets the shared header.

### Styling

- [x] Keep Tailwind (`uts:` prefix, no Preflight, `important`). Update `@source` in `src/admin/tailwind.css`: add `src/admin-app/**/*.js` (keep `includes/**/*.php`).
- [x] Use `@wordpress/components` for form controls, and Tailwind for layout and cards.

---

- [x] Verified in Chrome: no reloads between pages (title + admin menu follow), back/forward, unsaved-changes dialog, create → live preview (fade) → publish → `[uts id="13"]` → frontend renders the same fade slider; duplicate, trash (usage warning), restore, delete permanently; no console errors. Fixed during testing: list counts were stale on arrival; the builder's layout field used the Settings wording.

---

## 7. Build

- [x] `webpack.config.js`: replace the `settings` entry with `admin-app`.
- [x] Keep WordPress 5.8 support (`Requires at least: 5.8`): mount with `createRoot` when available, else `render()` (as in `src/settings/index.js`); `uts_register_build()` already adds the `react-jsx-runtime` fallback. Only use `@wordpress/components` and props that exist in 5.8, or guard newer ones.
- [x] Remove `src/settings/` after the move, and the `uts-settings` handle.
- [x] Run `npm run lint:js`, `lint:css` and `build` cleanly.

---

## 8. Accessibility and quality

- [x] Header tabs: `aria-current="page"` and visible focus.
- [x] Preview tabs: `role="tablist"` with arrow-key navigation.
- [x] Every icon-only button has a label. Notices are announced (`aria-live`). (Copy buttons have labels and an `aria-live` confirmation; notices use the WordPress `Notice` component.)
- [x] Respect `prefers-reduced-motion` in previews (already handled by `src/frontend`).
- [ ] Loading skeletons instead of blank areas.
- [ ] Test at 360px, 782px (WordPress mobile breakpoint) and 1280px widths.

---

## 9. Testing checklist (before release)

- [x] Class conversion: the snapshot script from section 3 gives identical output before and after.
- [x] WP-CLI: `uts_shortcode()` and `uts_setup_post_type()` (shipped in 1.0.1) still work through `functions.php`.
- [x] WP-CLI: table created on activation and on upgrade from 1.0.1, the current wordpress.org version (no table → table; existing testimonials and the `uts_settings` option untouched).
- [x] WP-CLI: CRUD, permissions, validation, precedence (`[uts id]` + attributes). `tests/db.php` (CRUD, validation, precedence) and `tests/rest.php` (permissions).
- [ ] Browser (Windows Chrome, "Browser 1"; the site is `http://learn.local`):
  - [x] Getting Started, Builder and Settings load without console errors.
  - [x] Tab switching without reload; back/forward works; direct URLs work.
  - [x] Create → preview → save → copy → paste on a page → frontend matches the preview. (Frontend checked by rendering the saved `[uts id]`, not by pasting into a page.)
  - [x] Edit an instance and confirm the page updates. Trash it and confirm the frontend outputs nothing (no PHP notices).
  - [ ] Editor role: Getting Started visible; Builder and Settings hidden unless the capability filter allows them.
- [ ] Old WordPress: install WordPress 5.8 locally and check that Getting Started, Builder and Settings render, save and show no console errors (the React fallbacks are only verified on 7.1 so far).
- [ ] Translations: `wp i18n make-pot` includes the PHP and JS strings.

---

## 10. Release (1.1.0)

- [ ] Version is already 1.1.0 everywhere (`Version:` header, `UTS_VERSION`, `Stable tag`, `package.json`). No bump; just confirm all four still match.
- [ ] `readme.txt`: add the builder and an "Improvement: code reorganized into classes" line to the existing **1.1.0** changelog entry (don't create a new version), FAQs ("How do I reuse a slider?", "What happens to my data when I delete the plugin?"), and builder screenshots.
- [x] Update `.claude/CLAUDE.md`: layout (`class-*.php` files and `functions.php` in `includes/`, `src/admin-app/`), conventions (see section 3), REST routes, the table and precedence rules.
- [ ] `npm run plugin-zip`. Check that the zip contains `build/` and no `src/` or `node_modules/`.
- [ ] Commits authored by Monzur Alam only (no AI attribution).
- [ ] Release commit: the existing local `Release 1.1.0` commit (`62f39c4`) will no longer be the last one. Add a final commit titled `Release 1.1.0` after this work (or ask before rewriting history; nothing is pushed yet).

---

## 12. Promo video (1.1.0)

Source: `.wordpress-org/video/promo.html` (the composition; it uses the real `build/frontend.*`, fictional demo testimonials and initials avatars) and `render.js` (renders it frame by frame in headless Chrome and pipes the frames to ffmpeg). Excluded from the plugin zip (`.wordpress-org` is in `.distignore`).

- [x] 62.5 s, 1920×1080, 30 fps, H.264 MP4 (the end card holds until the last line finishes; `DURATION` in promo.html).
- [x] Voiceover recorded (`.wordpress-org/audio/1.m4a` … `8.m4a`), placed on the cues, normalized to −16 LUFS: `.wordpress-org/video/promo-final.mp4` (+ `promo-final-captions.mp4` with burned-in captions, `promo.srt` for YouTube).
- [ ] Optional: add royalty-free music under the voice.
- [x] Uploaded to YouTube: https://youtu.be/KzOUthyMGew (in `uts_link( 'video' )` for Getting Started, and on its own line in `readme.txt` so wordpress.org embeds it).
- [ ] Optional: 9:16 cut (~30 s) for Shorts/Reels, and a 1280×720 thumbnail.

Re-render after UI changes (`npm run build` first):

```
node .wordpress-org/video/render.js --ffmpeg=path/to/ffmpeg.exe              # full MP4 -> .wordpress-org/video/promo.mp4
node .wordpress-org/video/render.js --stills=12,34.5 --out=some/dir/x.mp4     # PNG frames for review
python .wordpress-org/video/mix-audio.py path/to/ffmpeg.exe                    # voice.wav + promo.srt from .wordpress-org/audio/*.m4a
ffmpeg -i .wordpress-org/video/promo.mp4 -i .wordpress-org/video/voice.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart .wordpress-org/video/promo-final.mp4
```

### Voiceover script and timeline

Pace about 2.3 words per second, friendly and confident, not salesy. Each line fits its scene with a little air at the end; start each line on its "VO in" time. "Cues" are exact on-screen moments you can land a word on.

| # | Time | On screen | Voiceover (VO in → line) | Cues |
|---|------|-----------|--------------------------|------|
| 1 | 0:00–0:04 | Quote mark pops in; "Your clients love your work." / "Let the world see it." | 0:00.3 → "Your clients love your work. Let the world see it." | 0:00.7 line 1 appears · 0:01.7 line 2 appears |
| 2 | 0:04–0:10 | "Introducing Ultimate 3D Testimonial Slider"; plain text reviews turn into the 3D coverflow slider | 0:04.3 → "Meet Ultimate 3D Testimonial Slider. It turns plain reviews into a stunning 3D showcase." | 0:06.2 plain text fades · 0:06.5 slider appears · 0:08.0 first slide change |
| 3 | 0:10–0:20 | Browser window, "5 layouts": Slider → Grid → List → Masonry → Ticker (2 s each) | 0:10.4 → "Pick a layout: a 3D slider, a clean grid, a list, a masonry wall, or an endless scrolling ticker." | 0:10 Slider · 0:12 Grid · 0:14 List · 0:16 Masonry · 0:18 Ticker |
| 4 | 0:20–0:30 | "8 card styles · star ratings": Classic, Modern, Soft tint, Speech bubble, Elegant, Glass, Dark, Split (1.25 s each) | 0:20.4 → "Choose from eight card styles, from classic to glass and dark, with star ratings that show only where you add them." | 0:20.0 Classic · 0:21.25 Modern · 0:22.5 Soft tint · 0:23.75 Bubble · 0:25.0 Elegant · 0:26.25 Glass · 0:27.5 Dark · 0:28.75 Split |
| 5 | 0:30–0:42 | WordPress admin, Shortcode Builder: name typed, Card style → Split, Autoplay on, Save, Copy | 0:30.5 → "Build it in the Shortcode Builder. Name your slider, pick a style, turn on autoplay, and watch the live preview update. Save, and copy your shortcode." | 0:31.3 click name · 0:31.6–0:32.8 typing "Homepage slider" · 0:33.55 open Card style · 0:34.45 pick Split (preview changes) · 0:35.95 Autoplay on (preview starts moving) · 0:37.8 Save (notice + `[uts id="1"]`) · 0:39.75 Copy → "Copied!" |
| 6 | 0:42–0:50 | Block editor: shortcode pasted, Publish; then the live website with the slider | 0:42.5 → "Paste it on any page, with any theme or page builder, and it's live on your site." | 0:43.1 click the block · 0:43.4 shortcode pasted · 0:44.55 Publish · 0:44.6 "Page published." · 0:45.6–0:46.3 switch to the live site · 0:47.2 first slide change |
| 7 | 0:50–0:56 | "Everything you need": 8 feature tiles pop in | 0:50.5 → "Five layouts, eight styles, star ratings. Lightweight, accessible and mobile ready." | 0:50.3–0:51.7 tiles appear one by one |
| 8 | 0:56–1:00 | Icon, name, "Free on WordPress.org", "Search … in Plugins → Add New" | 0:56.4 → "Ultimate 3D Testimonial Slider. Free on WordPress.org." | 0:56.5 name · 0:56.9 "Free on WordPress.org" · 0:57.3 search hint |

Full script (for reading straight through, about 52 s of speech):

> Your clients love your work. Let the world see it.
> Meet Ultimate 3D Testimonial Slider. It turns plain reviews into a stunning 3D showcase.
> Pick a layout: a 3D slider, a clean grid, a list, a masonry wall, or an endless scrolling ticker.
> Choose from eight card styles, from classic to glass and dark, with star ratings that show only where you add them.
> Build it in the Shortcode Builder. Name your slider, pick a style, turn on autoplay, and watch the live preview update. Save, and copy your shortcode.
> Paste it on any page, with any theme or page builder, and it's live on your site.
> Five layouts, eight styles, star ratings. Lightweight, accessible and mobile ready.
> Ultimate 3D Testimonial Slider. Free on WordPress.org.

Audio notes:

- Voice: record at 48 kHz, mono, then normalize to about −16 LUFS (YouTube). AI voice: ElevenLabs or Microsoft Edge voices; ask for a warm, mid-tempo read.
- Music: royalty-free, upbeat, 110–120 BPM (YouTube Audio Library, Pixabay Music). Duck it to about −20 dB under the voice, let it swell at 0:56 for the end card, fade out over the last second.
- Optional sound effects: soft "pop" at 0:00.1 and 0:56.1, light clicks on the cues in scene 5 and 6, a whoosh on each layout/style change.
- Editors: CapCut, DaVinci Resolve or Clipchamp. Put `promo.mp4` on the video track, voice on track 2, music on track 3; export 1920×1080, 30 fps, H.264, AAC 192 kbps.
- If a line runs long, trim words rather than speeding up; scenes 4 and 5 are the tightest.

---

## 11. Open decisions

0. **Scope check:** the class conversion, React app and builder make 1.1.0 much bigger and later. Alternative: ship 1.1.0 now as it is and do this as 1.2.0. Confirm 1.1.0.
1. **Capability for the builder:** ~~`manage_options` or `edit_posts`?~~ **Decided (default): `manage_options`**, filterable through `uts_builder_capability` (return `'edit_posts'` to let editors use the builder). `/preview` and `/status` need only `edit_posts`.
2. **Uninstall:** **Decided: a setting.** Settings → Advanced → "Keep data when the plugin is deleted" (option `uts_keep_data`, default **on**). On: settings and saved sliders stay. Off: the table and all plugin options are removed. Testimonial posts are always kept.
3. **Instance settings:** ~~changed keys or full snapshot?~~ **Decided (recommended): store only the changed keys**, so instances follow later global changes.
4. **Deleting an instance that is in use:** ~~block, warn or allow?~~ **Decided (default): warn and list the posts, then allow.**
5. **Builder in the Getting Started checklist:** ~~replace or add?~~ **Decided (default): added as an optional fifth step** ("Save a slider (optional)"), only for users who can use the builder.
6. **Class naming:** **Decided: keep the current style.** One class per file, `includes/class-{name}.php` holding `UTS\{Name}` (e.g. `class-cpt.php` → `UTS\CPT`, `class-admin-columns.php` → `UTS\Admin_Columns`). No prefixed file or class names like `class-uts-cpt.php` / `UTS_CPT`.

## Reference

- Removed playground and preview endpoint (reusable code): commit `f66460a`.
- Current Getting Started PHP (source for the port): `includes/getting-started.php` (becomes `class-getting-started.php` in section 3).
- Settings React app (to move): `src/settings/`.
- Frontend slider (re)init for previews: `window.utsSlider.init( root )` in `src/frontend/index.js`.
