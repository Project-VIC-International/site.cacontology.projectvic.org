---
layout: default
title: CAC Ontology releases
description: Download CAC Ontology v3.2.0, review changes to examples and validation, and find earlier ontology releases.
permalink: /releases
---

{% assign cac = site.cac_ontology %}
{% assign repo = 'https://github.com/Project-VIC-International/CAC-Ontology' %}
{% assign source = repo | append: '/blob/v' | append: cac.version %}

# CAC Ontology releases

[Get CAC Ontology v{{ cac.version }}]({{ repo }}/releases/tag/v{{ cac.version }}) or [review the migration checklist]({{ '/ontology/versioning' | relative_url }}#migration-guides) before upgrading an existing integration.

## Latest release

### v3.2.0 (December 17, 2026)

This release adds ways to record what happened in a missing-child response, what a source actually says and what an analyst concluded. It also corrects vocabulary references and strengthens checks on examples, queries and validation rules.

- **[Missing-child response]({{ source }}/docs/missing-child.md)** distinguishes sightings, discovery, report receipt and file entry. It also covers classification changes, alerts, leads, searches, canvasses and vehicle records.
- **[Analytic claims and communications]({{ source }}/docs/analytic-claims.md)** separates detection results from hypotheses about who or what produced an artifact. Analysts can link interpretations to quotations and supporting evidence.
- **[Safeguarding]({{ source }}/docs/safeguarding.md)** covers coerced participation, criminal exploitation, legal instruments, prevention resources and peer groups without an assumed hierarchy.
- **[Validation]({{ source }}/docs/validation.md)** checks declarations, sources for new terms, pinned imports, data values, SHACL rules and query behavior on Python 3.13 and 3.14.

#### What changes for existing adopters

Compare your query results before and after the upgrade. Reviewers traced **1,009 previously undefined identifiers** in the examples. For 555 without a defensible mapping, source fields remain as comments. A SPARQL query cannot return those comments as facts. Review the [migration decisions]({{ source }}/docs/example-migration.md) and the [changes to shape paths and targets]({{ source }}/docs/reference-review.md).

Of **{{ cac.examples }} example files**, 29 conform to the combined shapes and 44 are partial records with 420 documented violations. Choose a conforming file from the [example inventory]({{ source }}/docs/example-profiles.md) for importer tests. The [fictional timeline exercise]({{ '/developers' | relative_url }}#run-the-timeline-query) pairs one such graph with its query.

Read the [v{{ cac.version }} changelog]({{ source }}/CHANGELOG.md) for the full set of corrections and review decisions.

## Download

### GitHub repository

Use the release tag to reproduce the examples shown on this site.

```bash
git clone --branch v{{ cac.version }} https://github.com/Project-VIC-International/CAC-Ontology.git
cd CAC-Ontology
```

### Ontology files

The [ontology directory]({{ repo }}/tree/v{{ cac.version }}/ontology) contains 53 ontology and alignment files plus 50 SHACL shape files. Browse [topics and checking rules]({{ cac.namespace }}/ontologies.html) online or use the [file catalog]({{ source }}/docs/CAC-Ontology-List) to find a particular module.

### Examples

- [Example knowledge graphs]({{ repo }}/tree/v{{ cac.version }}/examples_knowledge_graphs) include 67 Turtle and six JSON-LD files.
- [SPARQL queries]({{ repo }}/tree/v{{ cac.version }}/example_SPARQL_queries) include {{ cac.sparql_suites }} files. Some files contain multiple queries.
- [Examples gallery]({{ '/examples' | relative_url }}) provides guided starting points.

## Version history

The links below preserve the original releases and examples. Use the [current inventory]({{ source }}/docs/example-profiles.md) when you need a graph checked against v{{ cac.version }}. For the complete history, see [all GitHub releases]({{ repo }}/releases) and the [changelog]({{ source }}/CHANGELOG.md).

### v3.1.0 (August 9, 2026)

The [v3.1.0 release]({{ repo }}/releases/tag/v3.1.0) expanded the semantic spine with `cac-core:ConditioningPhase` and added CaseLinker lifecycle modeling. It introduced stable unversioned ontology document identifiers, pinned CASE and UCO to 1.5.0 and gUFO to 1.0.0, and documented AI-assisted modeling through the CASE/UCO SDK MCP server.

- Legal outcomes gained charging instruments, conviction records, supervised-release conditions and payment schedules.
- NCMEC modeling added aggregate statistics, CyberTip identifier extraction and jurisdiction routing.
- Attribution and vulnerability updates addressed account and IP correlations, fabricated personas, image-leak threats, victim circumstances and case identification.

The [tagged repository]({{ repo }}/blob/v3.1.0/README.md) documents 50 ontology and alignment files, 47 shape files, 61 Turtle examples and 32 SPARQL files. See the [v3.1.0 changelog]({{ repo }}/blob/v3.1.0/CHANGELOG.md) for the original details.

### v3.0.0 (March 2026)

The [v3.0.0 release]({{ repo }}/releases/tag/v3.0.0) introduced the **semantic spine** in `cacontology-core-spine.ttl`. It organized the class hierarchy around the kinds of things described, including enduring entities, events, situations, roles and phases. Dedicated bridge modules aligned CAC with gUFO, UCO and CASE. Temporal modeling described investigation phases.

The project renamed `ai-generated-content` to `ai-csam`, `soe` to `sadistic-online-exploitation` and `sentencing` to `legal-outcomes`. See the [v3.0.0 changelog]({{ repo }}/blob/v3.0.0/CHANGELOG.md) for the architecture and migration details.

### v2.12.0 (March 2026)

The [victim recantation release]({{ repo }}/releases/tag/v2.12.0) introduced `cacontology-recantation.ttl` and its SHACL shapes. It modeled disclosure, changes to statements, risk factors, coercive pressure and the investigative response. Updates to case management, victim impact, training and custodial modules covered testimony planning, support, training and contact restrictions.

[Statement lifecycle example]({{ repo }}/blob/v2.12.0/examples_knowledge_graphs/coursing-justice-recantation-101-example.ttl) · [Matching queries]({{ repo }}/blob/v2.12.0/example_SPARQL_queries/coursing-justice-recantation-101-analytics.rq)

### v2.11.0 (February 20, 2026)

The [knowledge synthesis release]({{ repo }}/releases/tag/v2.11.0) introduced `cacontology-synthesis.ttl` to distinguish a work from its artifacts. Its shapes check evidence pointers, including line ranges or pages, and hashes represented with a UCO `HashFacet` or a legacy inline value. The SR2026.1 TF-CSEA systematic review example demonstrates this approach.

[Systematic review example]({{ repo }}/blob/v2.11.0/examples_knowledge_graphs/ipie-sr2026-1-tf-csea-systematic-review-example.ttl) · [Matching queries]({{ repo }}/blob/v2.11.0/example_SPARQL_queries/ipie-sr2026-1-tf-csea-systematic-review-analytics.rq)

### v2.10.0 (February 16, 2026)

The [emergency disclosure release]({{ repo }}/releases/tag/v2.10.0) added Emergency Disclosure Requests (EDRs) to `cacontology-platforms.ttl` and its shapes for time-sensitive missing-child investigations.

[Emergency disclosure example]({{ repo }}/blob/v2.10.0/examples_knowledge_graphs/police1-modern-missing-child-investigations-2026-example.ttl) · [Matching queries]({{ repo }}/blob/v2.10.0/example_SPARQL_queries/police1-modern-missing-child-investigations-2026-analytics.rq)

## Versioning

CAC follows [Semantic Versioning](https://semver.org/). Use a stable release for a reproducible deployment, pre-releases for evaluation and earlier tags to reproduce historical results. See [versioning and migration]({{ '/ontology/versioning' | relative_url }}) for major, minor and patch changes.

## Compatibility

CAC v{{ cac.version }} retains the v3 semantic spine, pins CASE and UCO to **{{ cac.case_uco_version }}** and gUFO to **{{ cac.gufo_version }}**, and uses `owl:versionIRI` to identify module versions. Check the [SDK's bundled vocabulary]({{ '/developers/recipes' | relative_url }}) before relying on its output for this release.

## Under development

To follow proposed modules, validation improvements, international coordination work or tutorials, review the [open issues]({{ repo }}/issues) and [pull requests]({{ repo }}/pulls). Read the [contributing guidelines]({{ repo }}/blob/main/CONTRIBUTING.md) before proposing a change.

## Support

Check the [documentation]({{ '/ontology/documentation' | relative_url }}) or [ask the community]({{ '/community' | relative_url }}) about a release or compatibility question.
