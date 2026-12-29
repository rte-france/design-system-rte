# Updating Design Tokens — Integration Guide

This guide describes how to bring design token changes made in Figma (**adding**, **changing**, **renaming** or **deleting** a token) into the code of the RTE Design System.

---

## Table of contents

1. [Context](#1-context)
   - [Primitives and semantic tokens](#primitives-and-semantic-tokens)
   - [Files involved](#files-involved)
   - [Naming convention](#naming-convention)
   - [Token generation](#token-generation)
2. [Process overview](#2-process-overview)
   - [Preliminary steps — Get up to date and create a branch](#preliminary-steps--get-up-to-date-and-create-a-branch)
   - [Step 1 — Export the tokens from Figma](#step-1--export-the-tokens-from-figma)
   - [Step 2 — Generate the token files](#step-2--generate-the-token-files)
   - [Step 3 — Review the changes](#step-3--review-the-changes)
   - [Step 4 — Update the code that uses the tokens](#step-4--update-the-code-that-uses-the-tokens)
   - [Step 5 — Check the result](#step-5--check-the-result)
   - [Step 6 — Commit your changes](#step-6--commit-your-changes)
   - [Step 7 — Generate the changesets and push the branch](#step-7--generate-the-changesets-and-push-the-branch)
   - [Last step — Open a Pull Request on GitHub](#last-step--open-a-pull-request-on-github)
3. [Troubleshooting](#3-troubleshooting)

---

## 1. Context

A design token is a named design value (a color, a spacing, a font size…). Components use the name rather than the value, so a value can be changed in one place and applied everywhere.

Tokens are defined in Figma, exported as JSON files into the `core` package, then converted into SCSS files (the style files used by the `react` and `angular` components) by a generation script.

### Primitives and semantic tokens

There are two levels of tokens, stored in **two different Figma files** and exported to **two different JSON files**:

| Level | Role | Example | Figma file | JSON file |
|---|---|---|---|---|
| Primitive | A raw value | `vert-digital/700` = `#0b8a4d` | `01.1 Primitives` | `primitives.json` |
| Semantic token | A usage, which points to a primitive or holds a value | `content/primary`, `radius/S` | `01.2 Design Tokens` | `tokens.json` |

Semantic colors have one value per theme and mode, for example `bleu-iceberg-light` and `bleu-iceberg-dark`.

---

### Files involved

```
packages/core/scripts/design-tokens/sourceFiles/tokens.json      ← semantic tokens exported from Figma
packages/core/scripts/design-tokens/sourceFiles/primitives.json  ← primitives exported from Figma
packages/core/design-tokens/primitives/                          ← generated primitives (colors, typography)
packages/core/design-tokens/tokens/public/themes/                ← generated semantic colors, one file per theme and mode
packages/core/design-tokens/tokens/public/                       ← generated spacing, border, typography, layout, opacity
packages/core/design-tokens/tokens/private/                      ← generated shadows, size, z-index
```

Only the JSON files are replaced manually. Files starting with `This file is auto-generated. Do not edit directly.` are rewritten by `npm run generate:tokens`: any manual change to them would be lost.

> **For developers:** some files in these folders are written by hand and are not updated by the script. Check them when a token they use is renamed or deleted: `primitives/_devColors.scss`, `tokens/public/_elevation.scss`, `tokens/private/_gradient.scss` and `abstract/mixins/`. Z-index values and the list of themes are defined in the generation script itself, not in Figma.

---

### Naming convention

The name in the code is the Figma name in lowercase, with each `/` replaced by `-`. The way it is written then depends on the type of token:

| Token type | Name in Figma | Name in the code |
|---|---|---|
| Semantic color | `content/brand-default` | `var(--content-brand-default)` |
| Spacing | `positive/spacing_100` | `$positive-spacing_100` |
| Border | `radius/S` | `$radius-s` |
| Typography | `heading/5XL/semibold/font-size` | `$heading-5xl-semibold-font-size` |
| Primitive color | `vert-digital/700` | `$vert-digital-700` |

---

### Token generation

The `npm run generate:tokens` command chains two operations:

1. **Primitives** — Reads `primitives.json` and regenerates the primitive colors and typography
2. **Semantic tokens** — Reads `tokens.json` and regenerates the colors of each theme, spacing, border, layout, typography, opacity, size and shadows

The command updates the token files only. It does **not** update the components that use a renamed or deleted token: see [step 4](#step-4--update-the-code-that-uses-the-tokens).

## 2. Process overview

The steps are the same for every type of change. Only the amount of work in step 4 differs:

| Change | Update the code in step 4? |
|---|---|
| Add a token | No, unless a component must start using it |
| Change the value of a token | No, components pick up the new value automatically |
| Rename a token | **Yes**, replace the old name wherever it is used |
| Delete a token | **Yes**, replace it with another token wherever it is used |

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
git switch -c feat/update-tokens
```

The branch name can be more descriptive or refer to the ticket number, e.g. `feat/dsr-190`. Write down the branch name: you will need it later to push your work.

#### 5. Install the dependencies

Install the tools used by the project's commands:

```bash
npm install
```

If it is the first time you use the project on your computer, also run `npm run generate:icons`, which creates the icon files needed in step 5.

---

### Step 1 — Export the tokens from Figma

1. Open the `01.2 Design Tokens` file in Figma. If the changes were made in a Figma branch, open that branch instead.
2. Switch to **Dev Mode**.
3. Run the [VarVar](https://www.figma.com/community/plugin/1341506281991381482/varvar) plugin.
4. Choose the JSON export and turn on the **Export using legacy format (v2.x)** option. The generation script expects this format.
5. Name the file `tokens.json`.
6. Save it in the following folder of the project, replacing the existing file:

   ```
   packages/core/scripts/design-tokens/sourceFiles/
   ```

> Check that the file is named exactly `tokens.json`. If your computer renamed it, for example to `tokens (1).json`, the script will keep using the old file.

#### If primitives were also changed

The `tokens.json` export does not contain the primitives. If a primitive was added, changed, renamed or deleted (for example `vert-digital/750`), follow the same process from the **`01.1 Primitives`** Figma file. The only difference is the file name: `primitives.json` instead of `tokens.json`. Save it in the same folder, replacing the existing file.

Never put both exports in a single file: the script needs them separate.

---

### Step 2 — Generate the token files

```bash
npm run generate:tokens
```

The generation worked if the terminal ends with:

```
✅ All design tokens generated successfully.
```

> The line `🚫 Skipping typography for mode mobile_tablet` is normal: only the desktop typography is generated.

---

### Step 3 — Review the changes

Open the **Source Control** panel of VS Code (branch icon in the left sidebar, shortcut `Ctrl+Shift+G`). The **Changes** list shows every modified file. Click a file to compare it before (left, red) and after (right, green).

Start with the `.scss` files in `packages/core/design-tokens/`, which are easier to read than the JSON files, and check that:

- every change made in Figma is there, in **all** the themes and modes concerned
- there is **no unexpected change**, such as a token you did not mean to touch
- for each renamed or deleted token, you write down the old name and its replacement: you need them in step 4

A renamed token appears as a deleted line (old name) and an added line (new name):

```diff
-  "decorative-rouge-indication": $rouge-indications-100,
+  "decorative-rouge-indications": $rouge-indications-100,
```

> If you see changes you did not expect, someone else may have modified the Figma file. Check with the design team before going further.

---

### Step 4 — Update the code that uses the tokens

> Skip this step if no token was renamed or deleted.

For each renamed or deleted token:

1. Open the global search with **Cmd+Shift+F** (Mac) or **Ctrl+Shift+F** (Windows).
2. Search for the old name **as written in the code**, with dashes and without `--` or `$`: `decorative-rouge-indication`, not `decorative/rouge-indication`.
3. In each result, replace the old name with the new one. For a deleted token, ask the design team which token replaces it.
4. Search **again without the first part of the name**, e.g. `rouge-indication`. Some components, such as Tag and Avatar, also use a short name without `decorative-`.
5. Repeat the search until the old name is no longer used.

Do not modify the results found in:

- `packages/core/design-tokens/`, in the auto-generated files
- `packages/core/scripts/design-tokens/sourceFiles/`, which contains the Figma exports
- the `CHANGELOG.md` files, which describe past versions
- the `dist` folders, which are generated

> **Avoid "Replace All".** A name can be contained in a longer one: replacing `rouge-indication` everywhere would also modify `rouge-indication-bold` and `rouge-indications`. Check the results one by one.

> Names listed in files ending in `.ts` or `.d.ts` (such as the colors available for a Tag) can be used directly by the applications built with the Design System. Ask a developer for help before changing them.

> **For developers:** `packages/design-docs/.storybook/theme.json` contains a separate copy of the color tokens for the documentation site theme. It is not updated by `generate:tokens`.

---

### Step 5 — Check the result

1. **Build the packages.** This checks that the styles are valid:

   ```bash
   npm run build:core
   npm run build:all
   ```

   If the terminal displays `Undefined variable`, a token or primitive is used but no longer exists: see [Troubleshooting](#3-troubleshooting).

   > The build does **not** detect an old color name written as `var(--old-name)`: the color is simply missing on screen. This is why the search in step 4 and the visual check below matter.

2. **Check the components visually.** Start Storybook, the site that displays all the components:

   ```bash
   npm --prefix packages/react run storybook
   ```

   Open http://localhost:7008 and look at the components using the modified tokens, in the themes concerned and in light and dark mode. To stop Storybook, press `Ctrl+C` in the terminal.

   For Angular, use `npm --prefix packages/angular run storybook` and open http://localhost:7007.

   > Run `npm run build:core` again whenever the tokens change, otherwise Storybook displays the old values.

3. **Run the linter**, which automatically fixes the formatting of the code:

   ```bash
   npm run lint:fix
   ```

   If the terminal displays errors that were not fixed automatically, ask a developer for help.

---

### Step 6 — Commit your changes

A commit saves a snapshot of your changes in the branch, with a message describing them. In VS Code:

1. Open the **Source Control** panel.
2. Click the **+** icon that appears when hovering the **Changes** title, to stage all changes (they move to a **Staged Changes** list).
3. In the message field at the top of the panel, type the commit message using this format:

   ```
   feat(tokens) : update tokens
   description of modification 1
   description of modification 2
   ...
   description of modification N
   ```

   - First line: `feat(tokens) : update tokens`.
   - Then the description of each modification, one per line. In the VS Code message field, **Enter** creates a new line.

   Example:

   ```
   feat(tokens) : update tokens
   add content/brand-disabled
   change chart/category-4 to vert-foret/500
   rename decorative/rouge-indication to decorative/rouge-indications
   rename decorative/rouge-indication-bold to decorative/rouge-indications-bold
   add primitive vert-digital/750
   reassign success tokens to vert-digital/750 in light mode
   ```

4. Click **Commit**.

> **Renamed or deleted tokens** can break the applications that use them. Ask a developer whether the change must be published as a breaking change (a new major version). If so, the first line becomes `feat(tokens)!: update tokens`, with no space between `!` and `:`.

---

### Step 7 — Generate the changesets and push the branch

1. Generate the changesets (files describing the change, used to produce the release notes and the new version numbers of the packages):

   ```bash
   npm run auto-changesets
   ```

   This command automatically adds the changeset files to the commit you just created. Run it **after** committing and **before** pushing.

2. Send your branch to GitHub (replace `feat/update-tokens` with the name of your branch):

   ```bash
   git push --set-upstream origin feat/update-tokens
   ```

   `--set-upstream` links your local branch to the one created on GitHub; it is only needed the first time you push this branch.

---

### Last step — Open a Pull Request on GitHub

A Pull Request (PR) asks the team to review your branch and merge it into `main`.

1. After `git push`, the terminal displays a link to create the PR, for example:

   ```
   remote: Create a pull request for 'feat/update-tokens' on GitHub by visiting:
   remote:      https://github.com/rte-france/design-system-rte/pull/new/feat/update-tokens
   ```

   Open this link: in the VS Code terminal, hold **Cmd** (Mac) or **Ctrl** (Windows) and click it. It opens the PR creation page on GitHub.
   > If you cannot find the link, go to https://github.com/rte-france/design-system-rte: click **Compare & pull request** in the yellow banner showing your branch name, or go to the **Pull requests** tab, click **New pull request**, choose `main` as **base** and your branch as **compare**.
2. Check that **base** is `main` and **compare** is your branch.
3. Fill in the PR:
   - **Title**: `DSR-[Jira ticket number] : tokens - [description of the change]`, e.g. `DSR-1226 : tokens - update tokens`
   - **Description**: the list of modifications, clearly indicating the renamed and deleted tokens. Do not include links to the Figma files: they are private and the repository is public.
4. Click **Create pull request**.
5. Ask a developer of the team to review the PR (in the **Reviewers** section on the right, or directly by message).
6. Wait for the automatic checks at the bottom of the PR to be green and for the PR to be approved. It can then be merged into `main`.

## 3. Troubleshooting

| Problem | Likely cause | Solution |
|---|---|---|
| No file appears in **Changes** after the export | The JSON file was saved in the wrong folder or under another name | Check the folder and the exact file name ([step 1](#step-1--export-the-tokens-from-figma)) |
| `generate:tokens` displays an error | The JSON file has the wrong format, or contains both the primitives and the semantic tokens | Export again with the legacy format option, one Figma file at a time |
| The build displays `Undefined variable` with a primitive, e.g. `$vert-digital-750` | A token uses a primitive that is missing from `primitives.json` | Export the primitives too, then run `npm run generate:tokens` again |
| The build displays `Undefined variable` with another token, e.g. `$radius-s` | The token was renamed or deleted but is still used | Replace the old name ([step 4](#step-4--update-the-code-that-uses-the-tokens)) |
| A color is missing in Storybook | A component still uses the old name of a color token | Search for the old name ([step 4](#step-4--update-the-code-that-uses-the-tokens)) |
| An unknown theme file appears in `packages/core/design-tokens/tokens/public/themes/base/` | A theme or mode exists in Figma but is not declared in the generation script, so it has no effect in the code | Do not commit yet: the repository is public, and the theme is also included in `tokens.json`. Ask a developer to remove it from the export, or to add it to the script if it is ready to be published |
