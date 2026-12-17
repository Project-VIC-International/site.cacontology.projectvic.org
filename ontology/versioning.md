---
layout: default
title: Versioning and migration
description: Identify the version of a CAC Ontology module and check local mappings, examples and queries before upgrading.
permalink: /ontology/versioning
---

{% assign cac = site.cac_ontology %}
{% assign repo = 'https://github.com/Project-VIC-International/CAC-Ontology' %}
{% assign source = repo | append: '/blob/v' | append: cac.version %}

# Versioning and migration

Use the [CAC Ontology v{{ cac.version }} release]({{ repo }}/releases/tag/v{{ cac.version }}) to reproduce the training exercises. The [release history]({{ '/releases' | relative_url }}) and [changelog]({{ source }}/CHANGELOG.md) explain how the vocabulary and checks have changed.

## Versioning strategy

CAC Ontology follows [Semantic Versioning](https://semver.org/). Major releases introduce breaking or architectural changes, minor releases add capabilities, and patch releases correct defects. Review the migration notes for each upgrade. A stable term can still appear in a changed constraint or query.

## Current version

CAC v{{ cac.version }} keeps the semantic spine from v3.0.0 and the conditioning phase from v3.1.0. The [module catalog]({{ source }}/docs/CAC-Ontology-List) lists the ontology and shape files that ship together. CASE and UCO imports remain pinned to **{{ cac.case_uco_version }}** and gUFO to **{{ cac.gufo_version }}**.

## Module versioning

Since v3.1.0, each ontology document has a stable identifier and a separate `owl:versionIRI` for a specific release. A term namespace identifies the vocabulary used in a graph. The following identifiers all refer to the [semantic spine]({{ source }}/ontology/cacontology-core-spine.ttl) in different ways.

| Purpose | Identifier |
| --- | --- |
| Name the ontology document | `https://cacontology.projectvic.org/core` |
| Import this version of the spine | `https://cacontology.projectvic.org/core/{{ cac.version }}` |
| Expand the term prefix `cac-core:` | `https://cacontology.projectvic.org/core#` |
| Identify the phase class | `https://cacontology.projectvic.org/core#Phase` |

## Version information in ontology files

This excerpt shows the spine declaration. Pin the version when importing a module. Keep the [term namespaces]({{ source }}/docs/namespaces-and-prefixes.md) stable in your data.

```turtle
@prefix owl: <http://www.w3.org/2002/07/owl#> .

<https://cacontology.projectvic.org/core>
    a owl:Ontology ;
    owl:versionIRI <https://cacontology.projectvic.org/core/{{ cac.version }}> ;
    owl:versionInfo "{{ cac.version }}" .
```

## Compatibility

### Backward compatibility

The v3.2.0 compatibility inventory retains all 4,635 previously declared CAC vocabulary identifiers. Earlier examples and shapes also used undeclared terms. Some now have definitions, others have replacements, and some unsupported fields survive only as source comments. Queries cannot retrieve comments as graph statements.

### CASE/UCO compatibility

Check the [interoperability guide]({{ source }}/docs/interoperability.md) for bridge mappings and import versions. The [CASE/UCO SDK]({{ '/developers/recipes' | relative_url }}) has its own release cycle. Check the bundled CAC version before relying on generated terms or validation results.

## Migration guides

For a move from v3.1.0 to v3.2.0, work on a copy of your data and retain your earlier results for comparison.

1. Update your imports to the new version IRIs. Check your local prefixes against the released declarations.
2. Compare the terms used by your importer with the [example migration ledger]({{ source }}/docs/example-migration.csv). Read the [decision guide]({{ source }}/docs/example-migration.md) before mapping a field to a broader term.
3. Check your local targets and property paths against the [shape review]({{ source }}/docs/reference-review.md). Review [rule changes]({{ source }}/docs/shacl-review.md) if your system derives additional statements.
4. Run the [declaration and SHACL checks]({{ '/getting-started' | relative_url }}#validation), then compare results for a known record. Look for missing rows, unbound columns and values with a changed meaning.
5. Review unresolved differences against the original source. Leave an unsupported field unresolved and document the gap.

## Support

Browse the [documentation]({{ '/ontology/documentation' | relative_url }}), review [GitHub issues]({{ repo }}/issues) or ask the [community]({{ '/community' | relative_url }}) about a migration using a fictional example.
