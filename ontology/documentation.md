---
layout: default
title: Documentation guide
description: Find the CAC Ontology reference, versioned technical guides, release checks, examples and tools for developers.
permalink: /ontology/documentation
---

{% assign cac = site.cac_ontology %}
{% assign repo = 'https://github.com/Project-VIC-International/CAC-Ontology' %}
{% assign source = repo | append: '/blob/v' | append: cac.version %}

# Documentation guide

Use the [online reference]({{ cac.namespace }}/) to look up a term. Use the [v{{ cac.version }} source files]({{ repo }}/tree/v{{ cac.version }}) to reproduce a mapping, review a rule or run a query against the same version used here.

## Online documentation

- [Entities A–Z]({{ cac.namespace }}/entities-az.html) lists classes, properties, named individuals and checking rules.
- [Ontology topics]({{ cac.namespace }}/ontologies.html) groups definitions and validation rules by subject.
- [Agent access]({{ cac.namespace }}/agents.html) explains how software can retrieve the vocabulary. Try the [machine-readable index]({{ cac.namespace }}/api/v1/index.json) or the [OpenAPI description]({{ cac.namespace }}/openapi.json).

## Repository documentation

| Task | Guide for v{{ cac.version }} |
| --- | --- |
| Start modeling an investigation | [User guide]({{ source }}/docs/user_doc.md) |
| Identify the relevant modules and dependencies | [Architecture]({{ source }}/docs/architecture.md) and [file catalog]({{ source }}/docs/CAC-Ontology-List) |
| Review design decisions and modeling patterns | [Design]({{ source }}/docs/design.md) |
| Confirm a prefix, import or alignment | [Namespaces]({{ source }}/docs/namespaces-and-prefixes.md) and [interoperability]({{ source }}/docs/interoperability.md) |
| Check the project's scope and requirements | [Product requirements]({{ source }}/docs/PRD.md) |
| Look up terminology and acronyms | [Glossary]({{ source }}/docs/glossary.md) |

## Module-specific documentation

- [Missing-child response]({{ source }}/docs/missing-child.md) covers sightings, reports, alerts, searches and leads.
- [Analytic claims and communications]({{ source }}/docs/analytic-claims.md) explains how to distinguish a source, an observation and an interpretation.
- [Safeguarding]({{ source }}/docs/safeguarding.md) covers roles, legal instruments, enterprise structures and prevention.

For other topics, find the file in the [module guide]({{ '/ontology' | relative_url }}). Read the class and property descriptions in `rdfs:comment`, then check the declared relationships and shapes.

## Examples

The [example directory]({{ repo }}/tree/v{{ cac.version }}/examples_knowledge_graphs) contains {{ cac.examples }} files in Turtle and JSON-LD. The [conformance inventory]({{ source }}/docs/example-profiles.md) separates examples that pass the combined shapes from partial records retained for traceability. Use a conforming graph to test an importer.

## SPARQL queries

The [query directory]({{ repo }}/tree/v{{ cac.version }}/example_SPARQL_queries) contains {{ cac.sparql_suites }} files. Start with the [timeline exercise]({{ '/developers' | relative_url }}#run-the-timeline-query) to see how a query connects the report, sighting and file entry. The [examples gallery]({{ '/examples' | relative_url }}) includes other investigation patterns.

## Validation documentation

Follow the [validation guide]({{ source }}/docs/validation.md) to reproduce the release checks. For an upgrade, compare the [example migration decisions]({{ source }}/docs/example-migration.md), [SHACL paths and targets]({{ source }}/docs/reference-review.md) and [rule review]({{ source }}/docs/shacl-review.md) with your local mappings.

## API and tool integration

### Python tools

Follow the [installation steps]({{ '/getting-started' | relative_url }}#installation) in a clean Python 3.13 or 3.14 environment. Run this command from the ontology repository root to check the release.

```bash
python testing/validate_release.py
```

### Docker validation

The release checks run without a triple store. For the optional services, follow the [Docker guide]({{ source }}/testing/DOCKER_README.md) and review the image digests before starting the containers.

### CASE/UCO SDK

Project VIC supports the [CASE/UCO SDK]({{ cac.sdk_url }}) for application modeling. Use the [CAC recipes]({{ '/developers/recipes' | relative_url }}) for mapping examples and [Model with AI]({{ '/developers/ai-modeling' | relative_url }}) for the MCP workflow. Compare SDK output with the vocabulary and shapes from the release you target.

## Contributing to documentation

Read the [contributing guidelines]({{ repo }}/blob/main/CONTRIBUTING.md), fork the repository, edit the relevant guide in `docs/` and submit a pull request. Cite the source and include a fictional example that demonstrates the change. You can also [join the community]({{ '/community' | relative_url }}) or [browse training resources]({{ '/resources' | relative_url }}).
