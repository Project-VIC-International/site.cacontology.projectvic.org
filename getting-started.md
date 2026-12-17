---
layout: default
title: Getting started with CAC Ontology
description: Learn how to represent a missing-child report, follow a timeline and validate a fictional example with CAC Ontology.
permalink: /getting-started
---

{% assign cac = site.cac_ontology %}
{% assign source = 'https://github.com/Project-VIC-International/CAC-Ontology/blob/v' | append: cac.version %}

# Getting started with CAC Ontology

A witness last saw a child at 15:05. Someone realized the child was missing at 15:40. An officer received the report at 16:18. If a system stores just one field called “time,” which question can you answer?

The Crimes Against Children (CAC) Ontology gives each of these facts a distinct meaning. Try the fictional case below. You can work through the timeline in your browser without installing software.

## Choose your path

- **[Crimes Against Children Investigators]({{ '/investigators' | relative_url }})** reconstruct the sequence of events, check the time between them and identify what still needs confirmation.
- **[Ontologists]({{ '/ontologists' | relative_url }})** map each fact to a term, check the source and choose the appropriate validation rule.
- **[Developers]({{ '/developers' | relative_url }})** query the example graph, test a missing link and build a mapping with [CASE/UCO SDK recipes]({{ '/developers/recipes' | relative_url }}).

For a group introduction, open the [CAC Ontology presentation]({{ cac.presentation_url }}). For a separate browser exercise, [use CaseLinker to query published records]({{ '/caselinker' | relative_url }}) and trace an answer to its source. Keep private and active case information out of CaseLinker.

## What is CAC Ontology?

CAC Ontology describes investigations, reporting, legal processes, offender behavior, digital forensics and victim services. A system can use its vocabulary to link a report to an event, trace a finding to its source, or exchange records with another tool.

**Project VIC International** stewards the project and uses this common vocabulary in its technology ecosystem, including **VICTrace**. Investigators, advocacy organizations, researchers, agencies and developers can [suggest improvements]({{ '/community/join' | relative_url }}) as victim-centered language and investigative practice evolve.

## Plain language (what the files mean)

- An **RDF graph** connects statements. For example, a report refers to a sighting and the sighting identifies a witness.
- **Turtle** (`.ttl`) and **JSON-LD** (`.jsonld`) are two ways to write those statements.
- **SPARQL** (`.rq`) lets you ask a question across the graph, such as when an officer received a report.
- **SHACL** describes checks on the graph, such as whether a required date has the right type. A reviewer still needs to compare each statement with its source.

Look up unfamiliar terms in the [CAC Ontology glossary]({{ source }}/docs/glossary.md).

## Key concepts

### Namespace

A namespace identifies a vocabulary. A prefix is shorthand for it. In the example below, `mc:` stands for `https://cacontology.projectvic.org/missing-child#`. This lets different systems recognize the same concept even when they choose different prefixes. See [namespaces and prefixes]({{ source }}/docs/namespaces-and-prefixes.md).

### Ontology structure

The **semantic spine** groups concepts by kind, including events, roles and phases. Domain modules describe more specific concepts, such as a missing-child report. **Bridges** show how these concepts correspond to terms in other standards.

The [module guide]({{ '/ontology' | relative_url }}) groups the vocabulary by subject, from hotline intake and international coordination to exploitation patterns, specialized investigations, technical support, victim services and task force management.

## Quick start

**For developers and ontologists.** The next steps use code and a command line. Investigators and analysts can go straight to the [handoff exercise]({{ '/investigators' | relative_url }}) or [browse examples]({{ '/examples' | relative_url }}) without installing anything.

### Basic usage

This excerpt from the [fictional response graph]({{ source }}/examples_knowledge_graphs/missing-child-response.ttl) shows the report and two timestamps. It omits required details, including the link to the child. Use the full file for validation.

```turtle
@prefix ex: <https://example.org/missing-child/> .
@prefix mc: <https://cacontology.projectvic.org/missing-child#> .
@prefix uco-action: <https://ontology.unifiedcyberontology.org/uco/action/> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .

ex:report a mc:MissingChildReport ;
    mc:discoveredMissingTime "2026-09-01T15:40:00-04:00"^^xsd:dateTimeStamp ;
    uco-action:startTime "2026-09-01T16:18:00-04:00"^^xsd:dateTime .
```

The [discovery time]({{ cac.namespace }}/prop-mcdiscoveredmissingtime.html) and the time the officer received the report are **38 minutes apart**. Measuring from the sighting instead would give 73 minutes. [Compare all four times]({{ '/investigators' | relative_url }}) before using either interval.

### Installation

To run the checks locally, get the tagged release and activate a clean **Python 3.13 or 3.14** virtual environment. The dependency audit and the first download of the pinned vocabularies require internet access.

```bash
git clone --branch v{{ cac.version }} https://github.com/Project-VIC-International/CAC-Ontology.git
cd CAC-Ontology
python testing/audit_dependencies.py
python -m pip install --only-binary=:all: --require-hashes -r testing/requirements.txt
python -m pip check
```

### Validation

Use the **complete example file** from the checkout for these checks. The first command checks whether the terms are declared. The second applies the missing-child constraints to the data.

```bash
python testing/check_undefined_terms.py examples_knowledge_graphs/missing-child-response.ttl
python -m pyshacl -s ontology/cacontology-missing-child-shapes.ttl examples_knowledge_graphs/missing-child-response.ttl
```

The example should pass both checks. See the [validation guide]({{ source }}/docs/validation.md) for the full release tests and the [example inventory]({{ source }}/docs/example-profiles.md) for graphs with documented gaps.

## Model investigation data with AI

Use the [AI modeling guide]({{ '/developers/ai-modeling' | relative_url }}) with a fictional record to practice mapping a report or tool export. Project VIC supports the [CASE/UCO SDK]({{ cac.sdk_url }}) and its Model Context Protocol (MCP) server for this work. Check the SDK's vocabulary version, compare generated statements with the source and validate the graph against your target CAC release.

## Integration with CASE and UCO

CAC extends the Cyber-investigation Analysis Standard Expression (CASE) ontology and the Unified Cyber Ontology (UCO), part of the [Linux Foundation Cyber Domain Ontology ecosystem](https://cyberdomainontology.org/). It also uses gUFO, a lightweight implementation of the Unified Foundational Ontology.

CAC v{{ cac.version }} pins CASE and UCO imports to **{{ cac.case_uco_version }}** and gUFO to **{{ cac.gufo_version }}**. The example reuses a UCO action time and adds a CAC property for discovery. [Explore the architecture]({{ source }}/docs/architecture.md) or review [migration notes]({{ '/ontology/versioning' | relative_url }}) before changing versions.

## Next steps

- Find a class or property in [Entities A–Z]({{ cac.namespace }}/entities-az.html).
- Browse [examples]({{ '/examples' | relative_url }}), [downloads and publications]({{ '/resources' | relative_url }}) or the [documentation guide]({{ '/ontology/documentation' | relative_url }}).
- Read the [release notes]({{ '/releases' | relative_url }}) or [join the community]({{ '/community' | relative_url }}).

## Support

[Contact Project VIC]({{ '/contact' | relative_url }}), email [support@projectvic.zendesk.com](mailto:support@projectvic.zendesk.com) or [report an ontology issue](https://github.com/Project-VIC-International/CAC-Ontology/issues). Use fictional examples and leave sensitive case details out of public discussions.
