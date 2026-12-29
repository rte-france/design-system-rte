# Adding Icons — Integration Guide

This guide describes the two ways to add new icons to the RTE Design System: **automatically** via the Figma MCP (recommended), or **manually** from an exported SVG when the MCP is not available.

---

## Table of contents

1. [Context](#1-context)
   - [Files involved](#files-involved)
   - [Naming convention](#naming-convention)
   - [Component generation](#component-generation)
2. [Process overview](#2-process-overview)
   - [Preliminary steps — Get up to date and create a branch](#preliminary-steps--get-up-to-date-and-create-a-branch)
   - [Case 1 — Automated addition via Figma MCP](#case-1--automated-addition-via-figma-mcp)
   - [Case 2 — Manual addition](#case-2--manual-addition)

---

## 1. Context

Icons in the Design System are centralized in the `core` package and automatically propagated to the `react` and `angular` packages via a generation script.

### Files involved:

```
packages/core/assets/icons/                                      ← single source of truth (SVG files)
packages/react/src/components/icon/generated/                    ← auto-generated React components
packages/react/src/components/icon/IconMap.ts                    ← auto-generated React map
packages/angular/.../src/lib/components/icon/icon-map.ts       ← auto-generated Angular map
packages/angular/.../src/lib/components/icon/icon-glyphs.ts      ← auto-generated SVG literals for Angular
```

Only the first step is manual: **placing the correct SVG in `packages/core/assets/icons/`**. The rest is handled by `npm run generate:icons`.

---

### Naming convention

SVG files follow the `snake_case` convention.

| Icon type | Naming | Example |
|---|---|---|
| Simple icon | `icon_name.svg` | `format_align_left.svg` |
| Togglable icon — outlined variant | `icon_name_outlined.svg` | `eraser_outlined.svg` |
| Togglable icon — filled variant | `icon_name_filled.svg` | `eraser_filled.svg` |

Icons whose name ends with `_filled` or `_outlined` are automatically recognized as **togglable icons** and grouped under `TogglableIcons`. All others are placed in `RegularIcons`.

---

### Component generation

The `npm run generate:icons` command chains three operations:

1. **React** — Converts all SVGs from `packages/core/assets/icons/` into `.tsx` components via `@svgr/cli`, then regenerates `IconMap.ts` and `generated/index.ts`
2. **Angular** — Reads SVGs from `packages/core/assets/icons/` and regenerates `icon-map.ts` and `icon-glyphs.ts`
3. **Lint** — Runs `lint:fix` across the entire project

No manual changes to the generated files are needed.

## 2. Process overview

### Preliminary steps — Get up to date and create a branch

> All the commands in this guide are typed in a **terminal opened at the root of the project**. In VS Code, open one with **Terminal > New Terminal** (shortcut: `` Ctrl+` ``). Type each command, then press **Enter** and wait for it to finish before typing the next one.

#### 1. Open the project in your code editor

Open the `design-system-rte` folder in your code editor (for example VS Code: **File > Open Folder…**, then select the `design-system-rte` folder).

#### 2. Go to the `main` branch

New work always starts from `main`, the reference branch of the project:

```bash
git switch main
```

> You can also check which branch you are on in the bottom-left corner of VS Code. If the command refuses to switch because you have unsaved changes, ask a developer for help before going further.

#### 3. Get the latest version of `main`

Download the latest changes made by the team, then update your local copy of `main` with them:

```bash
git fetch --all
git pull --rebase
```

- `git fetch --all` retrieves the latest information from GitHub without modifying your files.
- `git pull --rebase` applies these latest changes to your local `main` branch.

This ensures your work starts from the most recent version of the Design System.

#### 4. Create a branch

Before making any changes, create a dedicated branch from `main`:

```bash
git switch -c feat/add-icons
```

The branch name can be more descriptive depending on the icons being added, e.g. `feat/add-eraser-icon`. Write down the branch name: you will need it later to push your work.

---

### Case 1 — Automated addition via Figma MCP

This method uses the Figma MCP to extract and create SVG files directly from Figma, without any manual editing.

> Prerequisite: be in **Agent** mode in your tool.

#### Prompt to use

```
Go to the Figma page https://www.figma.com/design/tKntdNwiF1x3jSpJ9Q0O0q/01.3-Iconography?node-id=604-642&m=dev
and retrieve all icons from the "Implémentation en cours" section.

Steps to follow:
1. Use mcp_figma_get_metadata on node 604-642 to list all icon node IDs
2. Use mcp_figma_use_figma with the following plugin code to export all SVGs at once:
   - Call exportAsync({ format: 'SVG' }) on each node
   - Decode the Uint8Array result with: let svg = ''; for (let i = 0; i < buf.length; i++) svg += String.fromCharCode(buf[i]);
   - Return an array of { name, svg } objects
3. For each SVG returned:
   - Remove the width and height attributes from the <svg> tag
   - Replace all hard-coded fill values (e.g. #1F1F1F, #201F1F) with currentColor on <path> tags
   - Create the file in packages/core/assets/icons/ using snake_case naming
   - For togglable icons (eraser, linked_services, etc.), suffix with _outlined or _filled

Do NOT fetch Figma asset URLs directly — they require authentication and will fail.
Once all files are created, confirm the list of added files.
```

#### Next step — Generate the components

```bash
npm run generate:icons
```

#### Next step — Check the generated icons

Before saving your work, make sure the icons were correctly added:

1. **Check the files.** In VS Code, open the **Source Control** panel (branch icon in the left sidebar, shortcut `Ctrl+Shift+G`). In the **Changes** list, you should see:
   - the new `.svg` files in `packages/core/assets/icons/`
   - for **React**: the new components in `packages/react/src/components/icon/generated/` and an updated `IconMap.ts`
   - for **Angular**: updated `icon-map.ts` and `icon-glyphs.ts` files in `packages/angular/.../components/icon/`

   If the React or Angular files are missing, the generation did not work: run `npm run generate:icons` again and read the messages displayed in the terminal.

2. **Check the icons visually.** Click on each new `.svg` file to preview it and compare it with the Figma design: right shape, no missing part, correct `_outlined` / `_filled` variant.

#### Next step — Run the linter

Run the linter, which automatically fixes the formatting of the code:

```bash
npm run lint:fix
```

> `npm run generate:icons` already runs this command at the end, so this is a safety check. If the terminal displays errors that were not fixed automatically, ask a developer for help.

#### Next step — Commit your changes

A commit saves a snapshot of your changes in the branch, with a message describing them. In VS Code:

1. Open the **Source Control** panel.
2. Click the **+** icon that appears when hovering the **Changes** title, to stage all changes (they move to a **Staged Changes** list).
3. In the message field at the top of the panel, type the commit message using this format:

   ```
   feat(icons) : add N icons
   icon_name_1
   icon_name_2
   ...
   icon_name_N
   ```

   - First line: `feat(icons) : add` followed by the number of icons added.
   - Then the name of each icon, one per line. In the VS Code message field, **Enter** creates a new line.

   Example:

   ```
   feat(icons) : add 3 icons
   eraser
   sync
   gauge
   ```

4. Click **Commit**.

#### Next step — Generate the changesets and push the branch

1. Generate the changesets (files describing the change, used to produce the release notes and the new version numbers of the packages):

   ```bash
   npm run auto-changesets
   ```

   This command automatically adds the changeset files to the commit you just created. Run it **after** committing and **before** pushing.

2. Send your branch to GitHub (replace `feat/add-icons` with the name of your branch):

   ```bash
   git push --set-upstream origin feat/add-icons
   ```

   `--set-upstream` links your local branch to the one created on GitHub; it is only needed the first time you push this branch.

#### Last step — Open a Pull Request on GitHub

A Pull Request (PR) asks the team to review your branch and merge it into `main`.

1. After `git push`, the terminal displays a link to create the PR, for example:

   ```
   remote: Create a pull request for 'feat/add-icons' on GitHub by visiting:
   remote:      https://github.com/rte-france/design-system-rte/pull/new/feat/add-icons
   ```

   Open this link: in the VS Code terminal, hold **Cmd** (Mac) or **Ctrl** (Windows) and click it. It opens the PR creation page on GitHub.
   > If you cannot find the link, go to https://github.com/rte-france/design-system-rte: click **Compare & pull request** in the yellow banner showing your branch name, or go to the **Pull requests** tab, click **New pull request**, choose `main` as **base** and your branch as **compare**.
2. Check that **base** is `main` and **compare** is your branch.
3. Fill in the PR:
   - **Title**: `DSR-[Jira ticket number] : icons - [description of the change]`, e.g. `DSR-190 : icons - add 3 icons`
   - **Description**: the list of added icons, and optionally a link to the Figma page.
4. Click **Create pull request**.
5. Ask a developer of the team to review the PR (in the **Reviewers** section on the right, or directly by message).
6. Wait for the automatic checks at the bottom of the PR to be green and for the PR to be approved. It can then be merged into `main`.

---

### Case 2 — Manual addition

> Use this method when the Figma MCP is not available.

#### Step 1 — Export the SVG from Figma

In Figma, select the desired icon and export it as SVG.

#### Step 2 — Clean up the SVG

The SVG exported by Figma contains attributes that must be removed or modified before integration.

**Exported SVG (raw):**
```svg
<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="..." fill="#1F1F1F"/>
</svg>
```

**Expected SVG (corrected):**
```svg
<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="..." fill="currentColor"/>
</svg>
```

Changes to apply:
- Remove the `width` and `height` attributes from the `<svg>` tag
- Replace any hard-coded `fill` value (e.g. `#1F1F1F`, `#201F1F`) with `currentColor` on `<path>` tags

### Step 3 — Place the file in `core`

Put the corrected SVG file in:

```
packages/core/assets/icons/
```

Follow the naming convention described in [section 1](#naming-convention).

### Step 4 — Generate the components

From the project root:

```bash
npm run generate:icons
```

