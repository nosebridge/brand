# Contributing to the Nosebridge brand

This repository holds artwork, not code, so it works a little differently from the
[organization's guide](https://github.com/nosebridge/.github/blob/main/CONTRIBUTING.md). The
[Code of Conduct](https://github.com/nosebridge/.github/blob/main/CODE_OF_CONDUCT.md) still
applies.

## Asking for something

- **A variant, size or format that's missing:**
  [request an asset](https://github.com/nosebridge/brand/issues/new?template=asset-request.yml).
- **A file that looks wrong or doesn't work somewhere:**
  [report a problem](https://github.com/nosebridge/brand/issues/new?template=asset-problem.yml).
- **A new logo or a change to the existing one:** open an issue first. Changes to the mark and
  colors are decided by the maintainers.

## Changing the files

1. Fork the repository and branch from `main`.
2. Change only the masters in [`source/`](source) or [`colors/palette.json`](colors/palette.json).
   Every other file is generated, and the workflow overwrites hand edits. The
   [designer brief](DESIGNER-BRIEF.md) lists the rules a master must follow.
3. To change what gets generated (new sizes, new icons), edit
   [`scripts/export.mjs`](scripts/export.mjs). Run `npm install` and then `npm run export` to try it.
4. Add a line under "Unreleased" in [CHANGELOG.md](CHANGELOG.md) if people will see the change.
5. Open a pull request. The **Export assets** check validates the masters and uploads a
   `brand-preview` download with every generated file. Look through it before asking for review.

Write the pull request title as a [Conventional Commit](https://www.conventionalcommits.org),
for example `feat: add the stacked lockup` or `fix: align the favicon on dark tabs`. Pull
requests are squash-merged, so the title becomes the commit on `main`.

## Releasing

Maintainers release after a visible change:

1. Move the "Unreleased" entries in [CHANGELOG.md](CHANGELOG.md) under a new version heading,
   such as `## 1.1.0 (2027-01-20)`. The changelog explains which number to bump.
2. Commit, then tag and push: `git tag v1.1.0 && git push origin v1.1.0`.
3. The **Release** workflow publishes a GitHub release with those notes and a zip of all files.
4. Update the copies in other repositories, such as
   [`nosebridge/.github`](https://github.com/nosebridge/.github/tree/main/profile).

## License

Changes to the scripts are licensed under the [MIT License](LICENSE). Artwork you contribute
becomes part of the Nosebridge logos and is covered by the
[usage rules](README.md#usage-rules).
