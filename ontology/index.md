---
layout: default
title: Ontology modules and structure
description: Find a CAC Ontology module, look up terms and learn how the semantic spine and SHACL shapes fit together.
permalink: /ontology
---

{% assign cac = site.cac_ontology %}
{% assign repo = 'https://github.com/Project-VIC-International/CAC-Ontology' %}
{% assign source = repo | append: '/blob/v' | append: cac.version %}

# Ontology modules and structure

Start with the question your data needs to answer. The [missing-child module]({{ cac.namespace }}/missing-child/) describes sightings, reports and searches. The [claims module]({{ cac.namespace }}/claims/) describes what an analyst concluded and the evidence behind it. The [communications module]({{ cac.namespace }}/communications/) separates quoted text from an interpretation.

[Browse all topics]({{ cac.namespace }}/ontologies.html) or [find a term by name]({{ cac.namespace }}/entities-az.html). For a worked example, follow the [ontologist training path]({{ '/ontologists' | relative_url }}).

## Overview

CAC Ontology v{{ cac.version }} ships **53 ontology and alignment files** and **50 SHACL shape files**. The [file catalog]({{ source }}/docs/CAC-Ontology-List) maps modules to the files that check them. Some modules share checks or have several sets of shapes.

## Where the canonical ontology lives

Use the [tagged ontology and shapes]({{ repo }}/tree/v{{ cac.version }}/ontology) to reproduce the exercises. The [development branch]({{ repo }}/tree/main/ontology) can contain changes for a later release.

## Ontology modules

### Semantic spine and bridges

The [semantic spine]({{ cac.namespace }}/core/) in `cacontology-core-spine.ttl` provides a common hierarchy rooted at `cac-core:Entity`. It distinguishes enduring entities, events, situations, roles and phases. The [spine shapes]({{ source }}/ontology/cacontology-core-spine-shapes.ttl) check constraints on these concepts.

Three bridge files connect the spine to external standards. The [architecture guide]({{ source }}/docs/architecture.md) explains how the layers work together.

- [CASE]({{ cac.namespace }}/bridge/case/) · `cacontology-bridge-case.ttl`
- [UCO]({{ cac.namespace }}/bridge/uco/) · `cacontology-bridge-uco.ttl`
- [gUFO]({{ cac.namespace }}/bridge/gufo/) · `cacontology-bridge-gufo.ttl`

The following six groups organize the domain files by subject. Each link opens the term reference. The filename alongside it identifies the corresponding source in the release.

### Core framework

- [Investigations and actions]({{ cac.namespace }}/#root-terms) · `cacontology-core.ttl`
- [Phases and time]({{ cac.namespace }}/temporal/) · `cacontology-temporal.ttl`
- [Hotline intake and referral]({{ cac.namespace }}/hotlines/) · `cacontology-hotlines.ttl`
- [NCMEC reports and CyberTips]({{ cac.namespace }}/us/ncmec/) · `cacontology-us-ncmec.ttl`
- [Case management]({{ cac.namespace }}/case-management/) · `cacontology-case-management.ttl`
- [Integration patterns]({{ cac.namespace }}/integration-patterns/) · `cacontology-integration-patterns.ttl`

### International coordination and global frameworks

- [Cross-border operations]({{ cac.namespace }}/international/) · `cacontology-international.ttl`
- [Partnerships]({{ cac.namespace }}/partnerships/) · `cacontology-partnerships.ttl`
- [Professional training]({{ cac.namespace }}/training/) · `cacontology-training.ttl`
- [Prevention programs]({{ cac.namespace }}/prevention/) · `cacontology-prevention.ttl`
- [Legal harmonization]({{ cac.namespace }}/legal-harmonization/) · `cacontology-legal-harmonization.ttl`
- [US federal law]({{ cac.namespace }}/usa-federal-law/) · `cacontology-usa-federal-law.ttl`
- [US legislation]({{ cac.namespace }}/usa-legislative/) · `cacontology-usa-legislative.ttl`

### Criminal activities and contexts

- [Production of child sexual abuse material]({{ cac.namespace }}/production/) · `cacontology-production.ttl`
- [Custody and positions of trust]({{ cac.namespace }}/custodial/) · `cacontology-custodial.ttl`
- [Online grooming]({{ cac.namespace }}/grooming/) · `cacontology-grooming.ttl`
- [Sexual extortion]({{ cac.namespace }}/sextortion/) · `cacontology-sextortion.ttl`
- [Athletic settings]({{ cac.namespace }}/athletic/) · `cacontology-athletic-exploitation.ttl`
- [Educational settings]({{ cac.namespace }}/educational/) · `cacontology-educational-exploitation.ttl`
- [Institutional settings]({{ cac.namespace }}/institutional-exploitation/) · `cacontology-institutional-exploitation.ttl`
- [Sadistic online exploitation]({{ cac.namespace }}/soe/) · `cacontology-sadistic-online-exploitation.ttl`
- [Sex trafficking]({{ cac.namespace }}/trafficking/) · `cacontology-sex-trafficking.ttl`
- [Recruitment networks]({{ cac.namespace }}/recruitment-networks/) · `cacontology-recruitment-networks.ttl`
- [Street recruitment]({{ cac.namespace }}/street/) · `cacontology-street-recruitment.ttl`
- [Extremist enterprises]({{ cac.namespace }}/extremist-enterprises/) · `cacontology-extremist-enterprises.ttl`
- [Law enforcement corruption]({{ cac.namespace }}/law-enforcement-corruption/) · `cacontology-law-enforcement-corruption.ttl`

### Specialized investigations

- [Missing-child response]({{ cac.namespace }}/missing-child/) · `cacontology-missing-child.ttl`
- [Stranger abduction]({{ cac.namespace }}/abduction/) · `cacontology-stranger-abduction.ttl`
- [Undercover operations]({{ cac.namespace }}/undercover/) · `cacontology-undercover.ttl`
- [Physical evidence]({{ cac.namespace }}/physical/) · `cacontology-physical-evidence.ttl`
- [Tactical operations]({{ cac.namespace }}/tactical/) · `cacontology-tactical.ttl`
- [Multi-jurisdictional operations]({{ cac.namespace }}/multi-jurisdiction/) · `cacontology-multi-jurisdiction.ttl`
- [Investigation coordination]({{ cac.namespace }}/investigation-coordination/) · `cacontology-investigation-coordination.ttl`
- [Asset forfeiture]({{ cac.namespace }}/asset-forfeiture/) · `cacontology-asset-forfeiture.ttl`

### Technical support and analysis

- [Digital forensics]({{ cac.namespace }}/forensics/) · `cacontology-forensics.ttl`
- [Detection and classification]({{ cac.namespace }}/detection/) · `cacontology-detection.ttl`
- [Analytic claims]({{ cac.namespace }}/claims/) · `cacontology-claims.ttl`
- [Communication findings]({{ cac.namespace }}/communications/) · `cacontology-communications.ttl`
- [Knowledge synthesis]({{ cac.namespace }}/synthesis/) · `cacontology-synthesis.ttl`
- [AI-generated content]({{ cac.namespace }}/ai-csam/) · `cacontology-ai-csam.ttl`
- [Platforms and service providers]({{ cac.namespace }}/platforms/) · `cacontology-platforms.ttl`
- [Platform infrastructure]({{ cac.namespace }}/infrastructure/) · `cacontology-platform-infrastructure.ttl`

### Victim services and task force management

- [Victim impact and recovery]({{ cac.namespace }}/victim-impact/) · `cacontology-victim-impact.ttl`
- [Changes to statements]({{ cac.namespace }}/recantation/) · `cacontology-recantation.ttl`
- [Task forces]({{ cac.namespace }}/taskforce/) · `cacontology-taskforce.ttl`
- [Specialized units]({{ cac.namespace }}/specialized-units/) · `cacontology-specialized-units.ttl`
- [Analyst wellbeing]({{ cac.namespace }}/analyst-wellbeing/) · `cacontology-analyst-wellbeing.ttl`
- [Legal outcomes and sentencing]({{ cac.namespace }}/legal-outcomes/) · `cacontology-legal-outcomes.ttl`
- [Sex offender registries]({{ cac.namespace }}/sex-offender-registry/) · `cacontology-sex-offender-registry.ttl`

### Validation components

SHACL shapes check the structure and values of a graph. Some use SPARQL to test relationships across records. A separate check identifies undeclared vocabulary. Review the [validation process]({{ source }}/docs/validation.md) and [rule decisions]({{ source }}/docs/shacl-review.md) before adopting a constraint.

## Namespace and prefixes

Use the [declared namespace]({{ source }}/docs/namespaces-and-prefixes.md) in each source file. Prefixes are shorthand. For example, the file `cacontology-physical-evidence.ttl` uses the namespace `https://cacontology.projectvic.org/physical#`.

| Prefix | Namespace | Purpose |
| --- | --- | --- |
| `cacontology:` | `https://cacontology.projectvic.org#` | Core investigation vocabulary |
| `cac-core:` | `https://cacontology.projectvic.org/core#` | Semantic spine |
| `mc:` | `https://cacontology.projectvic.org/missing-child#` | Missing-child response |

### Example usage

To model the receipt of a CyberTip, keep the investigation, the phase of work and the action separate.

| What the record describes | Domain class | Spine class |
| --- | --- | --- |
| The investigation itself | [CACInvestigation]({{ cac.namespace }}/class-cacontologycacinvestigation.html) | `cac-core:EnduringEntity` |
| The initial period of triage | [InitialPhase]({{ cac.namespace }}/class-cacontologyinitialphase.html) | `cac-core:Phase` |
| Receipt of the tip | [ReceiveCybertipAction]({{ cac.namespace }}/class-cacontologyreceivecybertipaction.html) | `cac-core:InvestigativeAction` |

Link the investigation to its phase with [hasPhase]({{ cac.namespace }}/prop-cacontologyhasphase.html). Link the action to that phase with [occursDuringPhase]({{ cac.namespace }}/prop-cacontologyoccursduringphase.html). Check the [core shapes]({{ source }}/ontology/cacontology-core-shapes.ttl) for additional required facts.

## Integration with CASE, UCO, and gUFO

CAC extends the Cyber-investigation Analysis Standard Expression (CASE) ontology and Unified Cyber Ontology (UCO) in the [Linux Foundation Cyber Domain Ontology ecosystem](https://cyberdomainontology.org/). It uses gUFO, a lightweight implementation of the Unified Foundational Ontology. This release pins CASE and UCO imports to **{{ cac.case_uco_version }}** and gUFO to **{{ cac.gufo_version }}**.

## Documentation resources

- [Versioning and migration]({{ '/ontology/versioning' | relative_url }}) explains stable identifiers, pinned imports and query changes.
- [Release history]({{ '/releases' | relative_url }}) covers the v3.0.0 semantic spine, v3.1.0 conditioning phase and v3.2.0 changes.
- [Documentation guide]({{ '/ontology/documentation' | relative_url }}) links to architecture, design, user guidance, requirements and terminology.
- [Getting started]({{ '/getting-started' | relative_url }}), [examples]({{ '/examples' | relative_url }}) and [resources]({{ '/resources' | relative_url }}) provide exercises and downloads.
