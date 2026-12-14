import fs from "fs";
import { execSync } from "node:child_process";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "../..");

const PACKAGE_MANIFESTS = {
  core: path.resolve(rootDir, "packages/core/package.json"),
  angular: path.resolve(rootDir, "packages/angular/projects/ds-rte-lib/package.json"),
  react: path.resolve(rootDir, "packages/react/package.json"),
} as const;

const OUTPUT_PATH = path.resolve(rootDir, "docs/COMPATIBILITY.md");

interface PackageManifest {
  version: string;
  peerDependencies?: Record<string, string>;
  dependencies?: Record<string, string>;
}

interface LatestPublishedVersions {
  core: string;
  angular: string;
  react: string;
}

interface CompatibilityMatrix {
  angularPeer: string;
  currentAngularMajor: string;
  reactPeer: string;
  coreRangeAngular: string;
  coreRangeReact: string;
  latestPublishedVersions: LatestPublishedVersions;
  angularNpmLines: AngularNpmLine[];
}

interface AngularNpmLine {
  distTag: string;
  packageVersion: string;
  angularPeer: string;
  coreRelationship: string;
  installCommand: string;
}

interface NpmPackageMetadata {
  peerDependencies?: Record<string, string>;
  dependencies?: Record<string, string>;
}

function generateCompatibilityMatrix(): void {
  const matrix = buildCompatibilityMatrix();
  const markdown = formatCompatibilityMarkdown(matrix);
  fs.writeFileSync(OUTPUT_PATH, markdown, "utf-8");
  console.log(`Compatibility matrix written to ${OUTPUT_PATH}`);
}

function readPeerDependency(
  peerDependencies: PackageManifest["peerDependencies"] | undefined,
  dependencyName: string,
  manifestPath: string,
): string {
  const range = peerDependencies?.[dependencyName];
  if (!range) {
    throw new Error(`Missing peer dependency "${dependencyName}" in ${manifestPath}.`);
  }
  return range;
}

function buildCompatibilityMatrix(): CompatibilityMatrix {
  const coreManifest = readManifest(PACKAGE_MANIFESTS.core);
  const angularManifest = readManifest(PACKAGE_MANIFESTS.angular);
  const reactManifest = readManifest(PACKAGE_MANIFESTS.react);

  const angularPeer = readPeerDependency(angularManifest.peerDependencies, "@angular/core", PACKAGE_MANIFESTS.angular);

  return {
    angularPeer,
    currentAngularMajor: extractMajorVersion(angularPeer),
    reactPeer: readPeerDependency(reactManifest.peerDependencies, "react", PACKAGE_MANIFESTS.react),
    coreRangeAngular: angularManifest.peerDependencies?.["@design-system-rte/core"] ?? "—",
    coreRangeReact: reactManifest.dependencies?.["@design-system-rte/core"] ?? "—",
    latestPublishedVersions: {
      core: coreManifest.version,
      angular: angularManifest.version,
      react: reactManifest.version,
    },
    angularNpmLines: [buildCurrentAngularLine(angularManifest), ...fetchLegacyAngularNpmLines()],
  };
}

function extractMajorVersion(range: string): string {
  const major = range.match(/\d+/)?.[0];
  if (!major) {
    throw new Error(`Cannot extract a major version from range "${range}".`);
  }
  return major;
}

function buildCurrentAngularLine(angularManifest: PackageManifest): AngularNpmLine {
  const distTag = "latest";
  const metadata: NpmPackageMetadata = {
    peerDependencies: angularManifest.peerDependencies,
    dependencies: angularManifest.dependencies,
  };

  return {
    distTag,
    packageVersion: angularManifest.version,
    angularPeer: metadata.peerDependencies?.["@angular/core"] ?? "—",
    coreRelationship: formatCoreRelationship(metadata, distTag),
    installCommand: buildAngularInstallCommand(distTag, metadata),
  };
}

function readManifest(manifestPath: string): PackageManifest {
  return JSON.parse(fs.readFileSync(manifestPath, "utf-8")) as PackageManifest;
}

function readNpmPackageMetadata(packageName: string, version: string): NpmPackageMetadata {
  const output = execSync(`npm view ${packageName}@${version} peerDependencies dependencies --json`, {
    encoding: "utf-8",
  });
  return JSON.parse(output) as NpmPackageMetadata;
}

function isLatestDistTag(distTag: string): boolean {
  return distTag === "latest";
}

function formatCoreRelationship(metadata: NpmPackageMetadata, distTag: string): string {
  const corePeer = metadata.peerDependencies?.["@design-system-rte/core"];
  let output = "—";
  if (corePeer) {
    output = "peer `@design-system-rte/core`";
    if (isLatestDistTag(distTag)) {
      output += " (latest)";
    }
    output += ` ${corePeer}`;
  }

  const coreDependency = metadata.dependencies?.["@design-system-rte/core"];
  if (coreDependency) {
    output = "dependency `@design-system-rte/core`";
    if (isLatestDistTag(distTag)) {
      output += " (latest)";
    }
    output += ` ${coreDependency}`;
  }

  return output;
}

function formatCoreInstallSpecifier(distTag: string, coreRange: string): string {
  if (isLatestDistTag(distTag)) {
    return "@design-system-rte/core";
  }

  const coreVersion = coreRange.replace(/^[\^~]/, "");
  return `@design-system-rte/core@${coreVersion}`;
}

function buildAngularInstallCommand(distTag: string, metadata: NpmPackageMetadata): string {
  const packageSpecifier = isLatestDistTag(distTag)
    ? "@design-system-rte/angular"
    : `@design-system-rte/angular@${distTag}`;
  const corePeer = metadata.peerDependencies?.["@design-system-rte/core"];
  const coreDependency = metadata.dependencies?.["@design-system-rte/core"];
  const coreRange = corePeer ?? coreDependency;
  let outputCommand = `npm install ${packageSpecifier}`;

  if (coreRange) {
    outputCommand += ` ${formatCoreInstallSpecifier(distTag, coreRange)}`;
  }

  return outputCommand;
}

function fetchLegacyAngularNpmLines(): AngularNpmLine[] {
  const distTagsOutput = execSync("npm view @design-system-rte/angular dist-tags --json", { encoding: "utf-8" });
  const distTags = JSON.parse(distTagsOutput) as Record<string, string>;
  const legacyTags = ["angular19", "angular18", "angular17"];

  return legacyTags
    .filter((distTag) => distTags[distTag])
    .map((distTag) => {
      const packageVersion = distTags[distTag];
      const metadata = readNpmPackageMetadata("@design-system-rte/angular", packageVersion);
      const angularPeer = metadata.peerDependencies?.["@angular/core"] ?? "—";

      return {
        distTag,
        packageVersion,
        angularPeer,
        coreRelationship: formatCoreRelationship(metadata, distTag),
        installCommand: buildAngularInstallCommand(distTag, metadata),
      };
    });
}

function formatLegacyAngularMajors(lines: AngularNpmLine[]): string {
  return lines
    .filter((line) => !isLatestDistTag(line.distTag))
    .map((line) => line.distTag.replace("angular", ""))
    .join("/");
}

function formatAngularNpmLinesSection(lines: AngularNpmLine[], currentAngularMajor: string): string[] {
  const output: string[] = [
    "## Angular npm dist-tags",
    "",
    `\`@design-system-rte/angular\` publishes **multiple release lines** on npm under dist-tags. There is **no \`angular${currentAngularMajor}\` tag** — the current Angular ${currentAngularMajor} line is \`@latest\`.`,
    "",
    `Do **not** run \`npm install @design-system-rte/angular\` on an Angular ${formatLegacyAngularMajors(lines)} app without a dist-tag — \`@latest\` targets Angular ${currentAngularMajor} only.`,
    "",
    "| npm dist-tag | Package version | Angular peer | `@design-system-rte/core` | Install |",
    "|--------------|-----------------|--------------|---------------------------|---------|",
  ];

  for (const line of lines) {
    output.push(
      `| \`${line.distTag}\` | ${line.packageVersion} | \`${line.angularPeer}\` | ${line.coreRelationship} | \`${line.installCommand}\` |`,
    );
  }

  output.push(
    "",
    "Other npm dist-tags (`rc`, `routerlink`, …) are internal or preview lines — not for production consumers.",
    "",
  );

  return output;
}

function formatAngularInstallLabel(line: AngularNpmLine, currentAngularMajor: string): string {
  if (isLatestDistTag(line.distTag)) {
    return `**Angular ${currentAngularMajor} (current line)** — use \`@latest\``;
  }
  const angularMajor = line.distTag.replace("angular", "");
  return `**Angular ${angularMajor} (legacy line)** — use the \`${line.distTag}\` dist-tag`;
}

function formatAngularInstallSection(lines: AngularNpmLine[], currentAngularMajor: string): string[] {
  const output = ["## Installing a compatible set", ""];

  for (const line of lines) {
    const label = formatAngularInstallLabel(line, currentAngularMajor);

    output.push(`${label}:`, "", "```bash", line.installCommand, "```", "");
  }

  output.push(
    `Ensure \`@design-system-rte/core\` matches the range for the dist-tag you chose (see tables above). **Angular ${Number(currentAngularMajor) + 1}+ is not supported** on any line.`,
    "",
  );

  return output;
}

function formatCompatibilityMarkdown(matrix: CompatibilityMatrix): string {
  const lines: string[] = [
    "<!-- Generated by npm run docs:compatibility-matrix — do not edit manually -->",
    "",
    "# Compatibility matrix",
    "",
    "This document describes supported runtime environments and the `@design-system-rte/core` versions required by each framework package release.",
    "",
    "Angular, React, and Core use **independent semver lines**. Matching version numbers across packages (for example `3.1.0` and `1.14.0`) does not mean they are interchangeable — use the Angular dist-tags table below.",
    "",
    "## Framework compatibility (Angular / React / Node.js)",
    "",
    "npm `peerDependencies` describe what the package manager **allows at install time**. They do not always match what Luciole **officially supports**. Use this table before installing.",
    "",
    "| Runtime | npm peer range | Officially supported |",
    "|---------|----------------|---------------------|",
    `| **Angular** (\`@latest\`) | \`${matrix.angularPeer}\` | **${matrix.currentAngularMajor}.x** (current line) |`,
    `| **React** | \`${matrix.reactPeer}\` | **18.x** |`,
    "| **Node.js** | — | 20 LTS |",
    "",
    ...formatAngularNpmLinesSection(matrix.angularNpmLines, matrix.currentAngularMajor),
    "## Latest published versions",
    "",
    "| Package | Version | Core relationship |",
    "|---------|---------|-------------------|",
    `| \`@design-system-rte/core\` | ${matrix.latestPublishedVersions.core} | — |`,
    `| \`@design-system-rte/angular\` | ${matrix.latestPublishedVersions.angular} | peer \`@design-system-rte/core\` ${matrix.coreRangeAngular} |`,
    `| \`@design-system-rte/react\` | ${matrix.latestPublishedVersions.react} | dependency \`@design-system-rte/core\` ${matrix.coreRangeReact} |`,
    "",
    ...formatAngularInstallSection(matrix.angularNpmLines, matrix.currentAngularMajor),
    "**React** — core is bundled as a dependency:",
    "",
    "```bash",
    "npm install @design-system-rte/react",
    "```",
    "",
    "Use **React 18.x** for supported setups. React 19+ may install without npm errors but is not CI-validated.",
    "",
  ];

  return lines.join("\n");
}

generateCompatibilityMatrix();
