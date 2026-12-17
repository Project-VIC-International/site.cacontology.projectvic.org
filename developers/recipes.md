---
layout: default
title: CASE/UCO SDK recipes
permalink: /developers/recipes
description: Choose a public CASE/UCO SDK modeling recipe for hotline referrals, missing-child reports, evidence provenance, interagency coordination or court records.
---

# CASE/UCO SDK recipes

Project VIC supports the [CASE/UCO SDK]({{ site.cac_ontology.sdk_url }}) for adopters building CASE/UCO/CAC knowledge graphs. Each recipe shows how to connect records so someone else can answer a question about the source.

**Working with warrant returns?** Read about [Project VIC's internal edition](#warrant-returns).

## Start with a missing-child report

Open [Missing Child Investigations]({{ site.cac_ontology.sdk_url }}/blob/v{{ site.cac_ontology.sdk_version }}/docs/recipes/cac-missing-child-investigation.md). The recipe separates reports from sightings and recovery actions. A missing-child report alone gives no basis to assert abduction.

[SDK v{{ site.cac_ontology.sdk_version }}]({{ site.cac_ontology.sdk_url }}/tree/v{{ site.cac_ontology.sdk_version }}) bundles CAC 3.1.0. For CAC **{{ site.cac_ontology.version }}**, use the [missing-child module guide](https://github.com/Project-VIC-International/CAC-Ontology/blob/v{{ site.cac_ontology.version }}/docs/missing-child.md) to check the exact terms and constraints. For example, the current module provides separate records for evaluating alert criteria and issuing an alert. An evaluation alone is insufficient evidence that an alert went out.

- [Investigators]({{ '/investigators' | relative_url }}) can reconstruct the timeline from a fictional report.
- [Ontologists]({{ '/ontologists' | relative_url }}) can check which record carries each timestamp.
- [Developers]({{ '/developers' | relative_url }}#run-the-timeline-query) can test whether all four times survive a data exchange.

## Reports and referrals

For reporting routes outside the US, start with hotline intake and the [international coordination recipe](#evidence-and-coordination). Match the roles and handoffs to the records in your jurisdiction.

- [Hotline Intake and Referral Lifecycle]({{ site.cac_ontology.sdk_url }}/blob/v{{ site.cac_ontology.sdk_version }}/docs/recipes/cac-hotline-intake-lifecycle.md) — Who reviewed the report, and who received the referral? Trace the separate actions in the [hotline example](https://github.com/Project-VIC-International/CAC-Ontology/blob/v{{ site.cac_ontology.version }}/examples_knowledge_graphs/hotline-lifecycle.ttl).
- [NCMEC CyberTip Reporting Workflow (US)]({{ site.cac_ontology.sdk_url }}/blob/v{{ site.cac_ontology.sdk_version }}/docs/recipes/cybertip-ncmec-workflow.md) - How does a provider's report to the National Center for Missing & Exploited Children connect to a CyberTip and the subsequent investigation?
- [Victim Rescue, Extraction, and Post-Rescue Services]({{ site.cac_ontology.sdk_url }}/blob/v{{ site.cac_ontology.sdk_version }}/docs/recipes/cac-victim-rescue-extraction.md) — Which organization provided each service, and which actions were part of the initial response?

## Evidence and coordination

- [CSAM Forensic Provenance and Victim Identification]({{ site.cac_ontology.sdk_url }}/blob/v{{ site.cac_ontology.sdk_version }}/docs/recipes/cac-csam-forensic-provenance.md) - Which acquisition and verification steps produced the recorded hash? Treat a hash or database match as a lead for review. A match alone cannot establish a victim's identity or a legal finding. Use synthetic metadata for practice.
- [Multi-Jurisdictional Task Force Operations]({{ site.cac_ontology.sdk_url }}/blob/v{{ site.cac_ontology.sdk_version }}/docs/recipes/cac-multi-jurisdiction-task-force.md) — Which agency handled each step, and where did responsibility change hands?
- [International Coordination and Cross-Border Operations]({{ site.cac_ontology.sdk_url }}/blob/v{{ site.cac_ontology.sdk_version }}/docs/recipes/cac-international-coordination.md) — Which organizations coordinated across borders, and what exchanges does the source document?

## Court records and public sources

- [Legal Charges, Sentencing, and Case Outcomes]({{ site.cac_ontology.sdk_url }}/blob/v{{ site.cac_ontology.sdk_version }}/docs/recipes/cac-legal-sentencing-outcomes.md) — Does the source establish a charge, a plea, a verdict or a sentence? Record each separately.
- [PACER Document Ingestion and CAC Modeling (US)]({{ site.cac_ontology.sdk_url }}/blob/v{{ site.cac_ontology.sdk_version }}/docs/recipes/cac-pacer-document-ingestion.md) - Which US federal court filing supports a particular claim? Keep the passage and document reference with the assertion.
- [Public-Record Capture Bundles]({{ site.cac_ontology.sdk_url }}/blob/v{{ site.cac_ontology.sdk_version }}/docs/recipes/public-record-capture.md) — Can a reviewer identify the captured file, the document it represents and any annotations added later?

Browse the [full recipe index]({{ site.cac_ontology.sdk_url }}/blob/v{{ site.cac_ontology.sdk_version }}/docs/recipes/INDEX.md) or [use the SDK with an AI agent]({{ '/developers/ai-modeling' | relative_url }}). Verify the selected terms against the [CAC reference]({{ site.cac_ontology.namespace }}/entities-az.html) and run the [release checks](https://github.com/Project-VIC-International/CAC-Ontology/blob/v{{ site.cac_ontology.version }}/docs/validation.md) before relying on a mapping.

## Warrant returns

Project VIC maintains an **internal edition of the CASE/UCO SDK** that helps adopters model warrant return data as CASE/UCO/CAC Ontology knowledge graphs. [Contact Project VIC]({{ '/contact' | relative_url }}) to discuss the structure of your data using a synthetic example. Keep case files, warrant returns and identifying information out of email and public issues.

The public [ICAC Search Warrant Arrest recipe]({{ site.cac_ontology.sdk_url }}/blob/v{{ site.cac_ontology.sdk_version }}/docs/recipes/cac-icac-search-warrant-arrest.md) covers a different task. It models what a press release says about warrant execution, custody and booking.
