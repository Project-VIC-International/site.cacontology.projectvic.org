# Publishing the training site

GitHub Pages serves [site.cacontology.projectvic.org](https://site.cacontology.projectvic.org/) from the [Pages workflow](.github/workflows/pages.yml). Pages uses GitHub Actions as its source. The custom domain is in `CNAME`, and `_config.yml` sets the same origin with an empty base path. Keep the existing DNS and HTTPS configuration.

## Release review

1. Create a release branch from `main`. Change `site_version` in `_config.yml` and add a matching entry to [CHANGELOG.md](CHANGELOG.md). Site tags use `vMAJOR.MINOR.PATCH`. The first planned tag is `v3.2.0`.
2. Set `cac_ontology.version` to the ontology being taught. Check its release notes, example profiles and reference statistics. Verify the public SDK's own vocabulary manifest before changing `sdk_version`. A site-only correction can use a new patch version without changing either upstream version.
3. Follow [the build instructions](README.md#build-and-test). Review the home page, each learning path, previous releases, the archive, slides and optional video. Check navigation by keyboard, the dialog's Escape key, narrow screens and the external sources for changed claims. Test private browsing with optional services off.
4. Open a pull request to `main`. Review CI results, source citations and reviewer comments before merging. Record solutions in related issues before closing them. Keep pending content requests open.

## Publication and tagging

After review, a push to `main` triggers validation and Pages deployment. Pull requests have read-only checks. Only a main-branch build packages the static site, with one day of retention, and the deployment waits for both exercise tests. A manual run from `main` also publishes. Do not check in `_site` or attach build archives to releases.

After deployment, `node tests/live.mjs` checks the live sitemap, version on every listed page, assets and download checksums. This step retries while caches refresh. Also verify the live homepage, [sitemap](https://site.cacontology.projectvic.org/sitemap.xml), training paths, example downloads, release history and links to the reference. Confirm the deployed commit in the Pages environment. Create a GitHub release with a new tag targeting **that exact reviewed commit**, using the matching site changelog entry. This repository's tag is independent of the CAC-Ontology tag.

The separate weekly [external link check](.github/workflows/links.yml) builds the site and checks public destinations. Inspect the log for automated requests that were refused or rate-limited. External checks can also be run with `node tests/external.mjs` against a production build.

## Troubleshooting

- If a build fails, review the first failing check. Refresh the lock deliberately with Bundler, review the changes and rerun the advisory and browser checks. Keep the lock's platform entries and checksums.
- For styling problems, check the exact stylesheet and script links in the deployed HTML. Jekyll adds a SHA-256 prefix to each URL through `_plugins/asset_versions.rb` so repeat visitors load updated files. The live check requests those same URLs without bypassing the cache. For domain problems, check the Pages source, `CNAME`, DNS and HTTPS status in repository settings.
- If a published change must be reversed, revert the change through a reviewed pull request. Verify the resulting deployment and record the correction as a new patch release. Keep existing release tags intact.

See [GitHub Pages custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site) and [Jekyll](https://jekyllrb.com/docs/).
