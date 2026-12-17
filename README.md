# CAC Ontology project and training site

[Project and training](https://site.cacontology.projectvic.org/) · [Ontology reference](https://cacontology.projectvic.org/) · [Ontology source v3.2.0](https://github.com/Project-VIC-International/CAC-Ontology/tree/v3.2.0)

This Jekyll site is the training companion to the Crimes Against Children Ontology. The site release **v3.2.0** teaches **CAC Ontology v3.2.0**, with CASE/UCO 1.5.0 and gUFO 1.0.0. The reference site publishes term definitions and machine-readable records.

## Explore the material

| Audience | First exercise |
| --- | --- |
| [Crimes Against Children Investigators](investigators.md) | Reconstruct a handoff from three fictional records. |
| [Ontologists](ontologists.md) | Map the times, compare the locations and test a constraint. |
| [Developers](developers/index.md) | Run a SPARQL query and check how a missing entry affects the results. |

Try [CaseLinker](caselinker.md) in a browser to check a question against published passages, or follow the [developer exercise](developers/index.md#query-caselinker-with-an-agent) to review a read-only SDK query. Never send private information to the public service.

Start with the [overview](getting-started.md), [examples](examples/index.md), [ontology modules](ontology/index.md) or [community](community/index.md). The [CASE/UCO SDK guide](developers/recipes.md) links to reviewed public recipes, explains the bundled vocabulary version and distinguishes Project VIC’s internal support for warrant returns. Use fictional training data. Never include case materials in this repository, issues or pull requests.

## Build and test

Use Ruby 4.0 with Bundler. The production dependency graph and checksums are in `Gemfile.lock`. From the repository root, run the following commands.

```sh
bundle install
bundle exec jekyll serve
```

Visit [localhost:4000](http://localhost:4000/). Restart the server after changing `_config.yml`. The Markdown sources use Liquid and Kramdown, so check the built HTML as well as the source.

For a production check on Linux, use a supported Node LTS with Chrome and an isolated Python 3.13 or 3.14 environment. CI tests both Python versions. Python runs the example query only. No Python service or Node runtime is deployed.

```sh
bundle exec bundle-audit check --update
JEKYLL_ENV=production bundle exec jekyll build --strict_front_matter
node tests/advisories.mjs
node tests/site.mjs
node tests/browser.mjs
python -m pip install --only-binary=:all: --require-hashes -r tests/requirements.txt
python tests/timeline.py
```

The advisory check requests current GitHub Advisory Database results for the two pinned Python packages. The example checks compare every graph and query to `tests/downloads.sha256`. Review provenance and update that manifest intentionally when adding a download.

The browser test uses a temporary profile, blocks external requests and accepts `CHROME_BIN` for the Chrome executable. It checks local links and fragments, the three learning paths, responsive layouts and consent behavior. See [deployment and release checks](DEPLOYMENT.md) for manual review and publication.

## Maintain the site

- Keep published URLs in front matter. Put shared navigation in `_config.yml` and `_data/explore.yml`. Update the layouts and `assets/css/main.css` alongside the [reference stylesheet](https://github.com/Project-VIC-International/cacontology.projectvic.org/blob/main/assets/site.css) when the shared design changes.
- Keep the current overview until a replacement is approved in [issue 21](https://github.com/Project-VIC-International/site.cacontology.projectvic.org/issues/21). Change `video_id` in `_config.yml` to the new 11-character YouTube ID. Verify the actual video, captions, presentation page and opt-in player. Update the issue with the solution before closing it.
- Review links to the tagged ontology and SDK independently. If an example changes, compare it to the tagged source and update its expected results. The older downloadable graphs and queries are historical snapshots.
- Submit changes by pull request with evidence for new technical claims and results of the checks. See the [contribution guidelines](https://github.com/Project-VIC-International/CAC-Ontology/blob/main/CONTRIBUTING.md) and [site changelog](CHANGELOG.md).

The [wordmark](https://cdn.prod.website-files.com/603bd9850e8442d1efe81a47/69617641195445d8fb86061f_ProjVICLogos-03.svg) and [favicon](https://cdn.prod.website-files.com/603bd9850e8442d1efe81a47/696179a350e6c626703489c5_favicon-32x32.png) under `assets/brand/` are unchanged copies of the public Project VIC International assets. The black wordmark sits on the light footer. The header and system font stack match the reference site without a third-party font request.

Site content is licensed under the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0).
