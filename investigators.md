---
layout: default
title: Crimes Against Children Investigators
description: Reconstruct a fictional missing-child timeline, check two location records and write a handoff another investigator can verify.
permalink: /investigators
---

{% assign release = 'https://github.com/Project-VIC-International/CAC-Ontology/blob/v' | append: site.cac_ontology.version %}

# Crimes Against Children Investigators

What does “reported at 16:18” mean? Prepare a handoff for the next shift using this fictional US case from CAC Ontology v{{ site.cac_ontology.version }}. Keeping each event and its source separate lets the next investigator see exactly what happened when.

Allow about 10 minutes. You can work alone, right on this page.

## Reconstruct the timeline

These records refer to the same child on 1 September 2026. All times are local, four hours behind UTC.

| Source | What the record says |
| --- | --- |
| Intake report | An officer received the report at **16:18**. The report says someone discovered the child was missing at **15:40**. It lists the park as the last known point. |
| Witness account | The witness saw the child at the street corner at **15:05**. |
| US National Crime Information Center (NCIC) | An officer made the Missing Person File entry at **16:31**. |

Write the four events in order. How much time passed between discovery and receipt? Which location can you attribute to the witness?

<details>
  <summary>Check your handoff</summary>
  <p>The witness saw the child at the corner at 15:05. Someone discovered the child was missing 35 minutes later, at 15:40. The officer received the report at 16:18, <strong>38 minutes after discovery</strong>. The NCIC entry followed 13 minutes later at 16:31.</p>
  <p>The witness account supports the corner. The report lists the park separately. These records leave open how the park became the last known point and whether the child traveled between the two locations.</p>
</details>

## Check the sources

Suppose the next shift asks, “Did the witness see the child in the park?” Check each statement against the record that supports it.

| Time | Record | What you can say about the location |
| --- | --- | --- |
| 15:05 | Witness sighting | The witness saw the child at the **corner**. |
| 15:40 | Discovery, as recorded in the report | The report gives no location for the discovery. |
| 16:18 | Receipt of the report | The report lists the **park** as the last known point. It gives no time for a sighting there. |
| 16:31 | NCIC entry | This entry records no new sighting. |

The witness supports only the corner. Keep the [point last seen]({{ site.cac_ontology.namespace }}/prop-mcpointlastseen.html) separate from the [last known point]({{ site.cac_ontology.namespace }}/prop-mclastknownpoint.html). If your system displays one location, what will you add to the handoff?

## What else the case records

- **Alerts.** At 16:35 the supervisor declined an AMBER Alert. The record leaves the question of abduction open. At 16:40 the supervisor issued an endangered missing advisory. At 16:41 an officer notified a state clearinghouse.
- **Follow-up.** The team searched an area and revisited a house after nobody answered. An officer followed up on a vehicle lead from a roadblock interview. A video review placed the vehicle elsewhere.
- **Closure of the advisory.** The supervisor reclassified the case after the child was located. At 18:08 the cancellation reported the child safe.

The [response guide]({{ release }}/docs/missing-child.md) describes how to record these decisions. NCIC, the alert review and the state clearinghouse reflect this US example. For your jurisdiction, identify the corresponding register, alert process and partner agency.

## Practice with your team

- Working alone? Compare your handoff with the answer above. With a partner, trade notes and check that each time has a source.
- **For forensic examiners**, use the [digital forensics vocabulary]({{ site.cac_ontology.namespace }}/forensics/) to check a training export from a tool such as VICTrace. In a CASE/UCO/CAC graph, follow a result back to the action, tool and source that produced it.
- Ask an [ontologist to map the records]({{ '/ontologists' | relative_url }}) and a [developer to run the exercise]({{ '/developers' | relative_url }}).
- [Review the basics]({{ '/getting-started' | relative_url }}), [look up a term in the glossary]({{ release }}/docs/glossary.md) or [choose another example]({{ '/examples' | relative_url }}).
- [Tell the community]({{ '/community' | relative_url }}) which details your team needs at handoff. Use fictional data only. Keep case records and identifying details out of public discussions.

<details>
  <summary>For technical staff · View the data and query files</summary>
  <p>In the <a href="{{ release }}/examples_knowledge_graphs/missing-child-response.ttl">fictional case on GitHub</a>, find <code>ex:sighting</code>, <code>ex:report</code> and <code>ex:entry</code>. The <a href="{{ release }}/example_SPARQL_queries/missing-child-timeline.rq">published query</a> retrieves the four times from those three records.</p>
  <p>Download the <a href="{{ '/examples/examples_knowledge_graphs/missing-child-response.ttl' | relative_url }}">case data (.ttl)</a> and <a href="{{ '/examples/example_SPARQL_queries/missing-child-timeline.rq' | relative_url }}">query (.rq)</a> for local use.</p>
</details>

## Try published records in CaseLinker

For a separate exercise, [ask a question in CaseLinker]({{ '/caselinker' | relative_url }}) and check the answer against a published agency or court passage. Use the public records already there. Never enter private information or details of an active case.
