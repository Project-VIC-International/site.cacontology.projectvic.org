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

A class describes a kind of thing, such as a report. A property records a detail or connects one record to another. The [v{{ cac.version }} reference]({{ cac.namespace }}/statistics.html) lists **{{ cac.classes }} classes** and **{{ cac.properties }} properties**. [Browse topics by subject](#ontology-modules) or [find the source files](#validation-components).

## Where the canonical ontology lives

Use the [tagged ontology and shapes]({{ repo }}/tree/v{{ cac.version }}/ontology) to reproduce the exercises. The [development branch]({{ repo }}/tree/main/ontology) can contain changes for a later release.

## Ontology modules

Choose a subject below to see its terms and definitions. Technical staff can also [review the shared structure](#semantic-spine-and-bridges) and [look up a source filename](#validation-components).

### Core framework

- [Investigations and actions]({{ cac.namespace }}/#root-terms)
- [Phases and time]({{ cac.namespace }}/temporal/)
- [Hotline intake and referral]({{ cac.namespace }}/hotlines/)
- [US NCMEC reports and CyberTips]({{ cac.namespace }}/us/ncmec/)
- [Case management]({{ cac.namespace }}/case-management/)
- [Integration patterns]({{ cac.namespace }}/integration-patterns/)

### International coordination and global frameworks

- [Cross-border operations]({{ cac.namespace }}/international/)
- [Partnerships]({{ cac.namespace }}/partnerships/)
- [Professional training]({{ cac.namespace }}/training/)
- [Prevention programs]({{ cac.namespace }}/prevention/)
- [Legal harmonization]({{ cac.namespace }}/legal-harmonization/)
- [US federal law]({{ cac.namespace }}/usa-federal-law/)
- [US legislation]({{ cac.namespace }}/usa-legislative/)

### Criminal activities and contexts

- [Production of child sexual abuse material]({{ cac.namespace }}/production/)
- [Custody and positions of trust]({{ cac.namespace }}/custodial/)
- [Online grooming]({{ cac.namespace }}/grooming/)
- [Sexual extortion]({{ cac.namespace }}/sextortion/)
- [Athletic settings]({{ cac.namespace }}/athletic/)
- [Educational settings]({{ cac.namespace }}/educational/)
- [Institutional settings]({{ cac.namespace }}/institutional-exploitation/)
- [Sadistic online exploitation]({{ cac.namespace }}/soe/)
- [Sex trafficking]({{ cac.namespace }}/trafficking/)
- [Recruitment networks]({{ cac.namespace }}/recruitment-networks/)
- [Street recruitment]({{ cac.namespace }}/street/)
- [Extremist enterprises]({{ cac.namespace }}/extremist-enterprises/)
- [Law enforcement corruption]({{ cac.namespace }}/law-enforcement-corruption/)

### Specialized investigations

- [Missing-child response]({{ cac.namespace }}/missing-child/)
- [Stranger abduction]({{ cac.namespace }}/abduction/)
- [Undercover operations]({{ cac.namespace }}/undercover/)
- [Physical evidence]({{ cac.namespace }}/physical/)
- [Tactical operations]({{ cac.namespace }}/tactical/)
- [Multi-jurisdictional operations]({{ cac.namespace }}/multi-jurisdiction/)
- [Investigation coordination]({{ cac.namespace }}/investigation-coordination/)
- [Asset forfeiture]({{ cac.namespace }}/asset-forfeiture/)

### Technical support and analysis

- [Digital forensics]({{ cac.namespace }}/forensics/)
- [Detection and classification]({{ cac.namespace }}/detection/)
- [Analytic claims]({{ cac.namespace }}/claims/)
- [Communication findings]({{ cac.namespace }}/communications/)
- [Knowledge synthesis]({{ cac.namespace }}/synthesis/)
- [AI-generated content]({{ cac.namespace }}/ai-csam/)
- [Platforms and service providers]({{ cac.namespace }}/platforms/)
- [Platform infrastructure]({{ cac.namespace }}/infrastructure/)

### Victim services and task force management

- [Victim impact and recovery]({{ cac.namespace }}/victim-impact/)
- [Changes to statements]({{ cac.namespace }}/recantation/)
- [Task forces]({{ cac.namespace }}/taskforce/)
- [Specialized units]({{ cac.namespace }}/specialized-units/)
- [Analyst wellbeing]({{ cac.namespace }}/analyst-wellbeing/)
- [Legal outcomes and sentencing]({{ cac.namespace }}/legal-outcomes/)
- [Sex offender registries]({{ cac.namespace }}/sex-offender-registry/)

### Semantic spine and bridges

The [semantic spine]({{ cac.namespace }}/core/) in `cacontology-core-spine.ttl` provides a common hierarchy rooted at `cac-core:Entity`. It distinguishes enduring entities, events, situations, roles and phases. The [spine shapes]({{ source }}/ontology/cacontology-core-spine-shapes.ttl) check constraints on these concepts.

Three bridge files connect the spine to external standards. The [architecture guide]({{ source }}/docs/architecture.md) explains how the layers work together.

- [CASE]({{ cac.namespace }}/bridge/case/)
- [UCO]({{ cac.namespace }}/bridge/uco/)
- [gUFO]({{ cac.namespace }}/bridge/gufo/)

### Validation components

CAC Ontology v{{ cac.version }} ships **53 ontology and alignment files** and **50 SHACL shape files**. The [file catalog]({{ source }}/docs/CAC-Ontology-List) maps modules to the files that check them. Some modules share checks or have several sets of shapes.

<details>
  <summary>For technical staff · Find a topic’s source file on GitHub</summary>
  <ul>
    <li>Semantic spine · <a href="{{ source }}/ontology/cacontology-core-spine.ttl"><code>cacontology-core-spine.ttl</code></a></li>
    <li>Investigations and actions · <a href="{{ source }}/ontology/cacontology-core.ttl"><code>cacontology-core.ttl</code></a></li>
    <li>Phases and time · <a href="{{ source }}/ontology/cacontology-temporal.ttl"><code>cacontology-temporal.ttl</code></a></li>
    <li>Hotline intake and referral · <a href="{{ source }}/ontology/cacontology-hotlines.ttl"><code>cacontology-hotlines.ttl</code></a></li>
    <li>NCMEC reports and CyberTips · <a href="{{ source }}/ontology/cacontology-us-ncmec.ttl"><code>cacontology-us-ncmec.ttl</code></a></li>
    <li>Case management · <a href="{{ source }}/ontology/cacontology-case-management.ttl"><code>cacontology-case-management.ttl</code></a></li>
    <li>Integration patterns · <a href="{{ source }}/ontology/cacontology-integration-patterns.ttl"><code>cacontology-integration-patterns.ttl</code></a></li>
    <li>Cross-border operations · <a href="{{ source }}/ontology/cacontology-international.ttl"><code>cacontology-international.ttl</code></a></li>
    <li>Partnerships · <a href="{{ source }}/ontology/cacontology-partnerships.ttl"><code>cacontology-partnerships.ttl</code></a></li>
    <li>Professional training · <a href="{{ source }}/ontology/cacontology-training.ttl"><code>cacontology-training.ttl</code></a></li>
    <li>Prevention programs · <a href="{{ source }}/ontology/cacontology-prevention.ttl"><code>cacontology-prevention.ttl</code></a></li>
    <li>Legal harmonization · <a href="{{ source }}/ontology/cacontology-legal-harmonization.ttl"><code>cacontology-legal-harmonization.ttl</code></a></li>
    <li>US federal law · <a href="{{ source }}/ontology/cacontology-usa-federal-law.ttl"><code>cacontology-usa-federal-law.ttl</code></a></li>
    <li>US legislation · <a href="{{ source }}/ontology/cacontology-usa-legislative.ttl"><code>cacontology-usa-legislative.ttl</code></a></li>
    <li>Production of child sexual abuse material · <a href="{{ source }}/ontology/cacontology-production.ttl"><code>cacontology-production.ttl</code></a></li>
    <li>Custody and positions of trust · <a href="{{ source }}/ontology/cacontology-custodial.ttl"><code>cacontology-custodial.ttl</code></a></li>
    <li>Online grooming · <a href="{{ source }}/ontology/cacontology-grooming.ttl"><code>cacontology-grooming.ttl</code></a></li>
    <li>Sexual extortion · <a href="{{ source }}/ontology/cacontology-sextortion.ttl"><code>cacontology-sextortion.ttl</code></a></li>
    <li>Athletic settings · <a href="{{ source }}/ontology/cacontology-athletic-exploitation.ttl"><code>cacontology-athletic-exploitation.ttl</code></a></li>
    <li>Educational settings · <a href="{{ source }}/ontology/cacontology-educational-exploitation.ttl"><code>cacontology-educational-exploitation.ttl</code></a></li>
    <li>Institutional settings · <a href="{{ source }}/ontology/cacontology-institutional-exploitation.ttl"><code>cacontology-institutional-exploitation.ttl</code></a></li>
    <li>Sadistic online exploitation · <a href="{{ source }}/ontology/cacontology-sadistic-online-exploitation.ttl"><code>cacontology-sadistic-online-exploitation.ttl</code></a></li>
    <li>Sex trafficking · <a href="{{ source }}/ontology/cacontology-sex-trafficking.ttl"><code>cacontology-sex-trafficking.ttl</code></a></li>
    <li>Recruitment networks · <a href="{{ source }}/ontology/cacontology-recruitment-networks.ttl"><code>cacontology-recruitment-networks.ttl</code></a></li>
    <li>Street recruitment · <a href="{{ source }}/ontology/cacontology-street-recruitment.ttl"><code>cacontology-street-recruitment.ttl</code></a></li>
    <li>Extremist enterprises · <a href="{{ source }}/ontology/cacontology-extremist-enterprises.ttl"><code>cacontology-extremist-enterprises.ttl</code></a></li>
    <li>Law enforcement corruption · <a href="{{ source }}/ontology/cacontology-law-enforcement-corruption.ttl"><code>cacontology-law-enforcement-corruption.ttl</code></a></li>
    <li>Missing-child response · <a href="{{ source }}/ontology/cacontology-missing-child.ttl"><code>cacontology-missing-child.ttl</code></a></li>
    <li>Stranger abduction · <a href="{{ source }}/ontology/cacontology-stranger-abduction.ttl"><code>cacontology-stranger-abduction.ttl</code></a></li>
    <li>Undercover operations · <a href="{{ source }}/ontology/cacontology-undercover.ttl"><code>cacontology-undercover.ttl</code></a></li>
    <li>Physical evidence · <a href="{{ source }}/ontology/cacontology-physical-evidence.ttl"><code>cacontology-physical-evidence.ttl</code></a></li>
    <li>Tactical operations · <a href="{{ source }}/ontology/cacontology-tactical.ttl"><code>cacontology-tactical.ttl</code></a></li>
    <li>Multi-jurisdictional operations · <a href="{{ source }}/ontology/cacontology-multi-jurisdiction.ttl"><code>cacontology-multi-jurisdiction.ttl</code></a></li>
    <li>Investigation coordination · <a href="{{ source }}/ontology/cacontology-investigation-coordination.ttl"><code>cacontology-investigation-coordination.ttl</code></a></li>
    <li>Asset forfeiture · <a href="{{ source }}/ontology/cacontology-asset-forfeiture.ttl"><code>cacontology-asset-forfeiture.ttl</code></a></li>
    <li>Digital forensics · <a href="{{ source }}/ontology/cacontology-forensics.ttl"><code>cacontology-forensics.ttl</code></a></li>
    <li>Detection and classification · <a href="{{ source }}/ontology/cacontology-detection.ttl"><code>cacontology-detection.ttl</code></a></li>
    <li>Analytic claims · <a href="{{ source }}/ontology/cacontology-claims.ttl"><code>cacontology-claims.ttl</code></a></li>
    <li>Communication findings · <a href="{{ source }}/ontology/cacontology-communications.ttl"><code>cacontology-communications.ttl</code></a></li>
    <li>Knowledge synthesis · <a href="{{ source }}/ontology/cacontology-synthesis.ttl"><code>cacontology-synthesis.ttl</code></a></li>
    <li>AI-generated content · <a href="{{ source }}/ontology/cacontology-ai-csam.ttl"><code>cacontology-ai-csam.ttl</code></a></li>
    <li>Platforms and service providers · <a href="{{ source }}/ontology/cacontology-platforms.ttl"><code>cacontology-platforms.ttl</code></a></li>
    <li>Platform infrastructure · <a href="{{ source }}/ontology/cacontology-platform-infrastructure.ttl"><code>cacontology-platform-infrastructure.ttl</code></a></li>
    <li>Victim impact and recovery · <a href="{{ source }}/ontology/cacontology-victim-impact.ttl"><code>cacontology-victim-impact.ttl</code></a></li>
    <li>Changes to statements · <a href="{{ source }}/ontology/cacontology-recantation.ttl"><code>cacontology-recantation.ttl</code></a></li>
    <li>Task forces · <a href="{{ source }}/ontology/cacontology-taskforce.ttl"><code>cacontology-taskforce.ttl</code></a></li>
    <li>Specialized units · <a href="{{ source }}/ontology/cacontology-specialized-units.ttl"><code>cacontology-specialized-units.ttl</code></a></li>
    <li>Analyst wellbeing · <a href="{{ source }}/ontology/cacontology-analyst-wellbeing.ttl"><code>cacontology-analyst-wellbeing.ttl</code></a></li>
    <li>Legal outcomes and sentencing · <a href="{{ source }}/ontology/cacontology-legal-outcomes.ttl"><code>cacontology-legal-outcomes.ttl</code></a></li>
    <li>Sex offender registries · <a href="{{ source }}/ontology/cacontology-sex-offender-registry.ttl"><code>cacontology-sex-offender-registry.ttl</code></a></li>
    <li>CASE · <a href="{{ source }}/ontology/cacontology-bridge-case.ttl"><code>cacontology-bridge-case.ttl</code></a></li>
    <li>UCO · <a href="{{ source }}/ontology/cacontology-bridge-uco.ttl"><code>cacontology-bridge-uco.ttl</code></a></li>
    <li>gUFO · <a href="{{ source }}/ontology/cacontology-bridge-gufo.ttl"><code>cacontology-bridge-gufo.ttl</code></a></li>
  </ul>
</details>

SHACL shapes check the structure and values of a graph. Some use SPARQL to test relationships across records. A separate check identifies undeclared vocabulary. Review the [validation process]({{ source }}/docs/validation.md) and [rule decisions]({{ source }}/docs/shacl-review.md) before adopting a constraint.

## Namespace and prefixes

Use the [declared namespace]({{ source }}/docs/namespaces-and-prefixes.md) in each source file. Prefixes are shorthand. The [quick reference]({{ '/resources/reference' | relative_url }}#namespace-structure) uses `cac:` for the same vocabulary that this page calls `cacontology:`. Check the complete identifier when comparing files. For example, the file `cacontology-physical-evidence.ttl` uses the namespace `https://cacontology.projectvic.org/physical#`.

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
