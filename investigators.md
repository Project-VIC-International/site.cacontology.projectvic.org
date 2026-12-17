---
layout: default
title: Crimes Against Children Investigators
description: Reconstruct a fictional missing-child timeline, check two location records and write a handoff another investigator can verify.
permalink: /investigators
---

# Crimes Against Children Investigators

What does “reported at 16:18” mean? Use this fictional case from CAC Ontology v{{ site.cac_ontology.version }} to prepare a handoff for the next shift. You can complete the exercise on this page without installing software.

## Reconstruct the timeline

These records all refer to the same child on 1 September 2026. All times use the same offset (UTC−04:00).

| Source | What the record says |
| --- | --- |
| Intake report | An officer received the report at **16:18**. The report says someone discovered the child was missing at **15:40**. It lists the park as the last known point. |
| Witness account | The witness saw the child at the street corner at **15:05**. |
| National Crime Information Center (NCIC) | An officer made the Missing Person File entry at **16:31**. |

Write the four events in order. How much time passed between discovery and receipt? Which location can you attribute to the witness?

<details>
  <summary>Check your handoff</summary>
  <p>The witness saw the child at the corner at 15:05. Someone discovered the child was missing 35 minutes later, at 15:40. The officer received the report at 16:18, <strong>38 minutes after discovery</strong>. The NCIC entry followed 13 minutes later at 16:31.</p>
  <p>The witness account supports the corner. The report lists the park separately. These records leave open how the park became the last known point and whether the child traveled between the two locations.</p>
</details>

## Check the sources

Open the [fictional case on GitHub](https://github.com/Project-VIC-International/CAC-Ontology/blob/v{{ site.cac_ontology.version }}/examples_knowledge_graphs/missing-child-response.ttl) and find `ex:sighting`, `ex:report` and `ex:entry`. Each label identifies a record you can check against your handoff.

Compare the definitions of [point last seen]({{ site.cac_ontology.namespace }}/prop-mcpointlastseen.html) and [last known point]({{ site.cac_ontology.namespace }}/prop-mclastknownpoint.html). If a tool showed a single location, which detail would your team lose?

## Practice with your team

- Ask an [ontologist to map the records]({{ '/ontologists' | relative_url }}) and a [developer to run the exercise]({{ '/developers' | relative_url }}). Share the [case file]({{ '/examples/examples_knowledge_graphs/missing-child-response.ttl' | relative_url }}) and [query file]({{ '/examples/example_SPARQL_queries/missing-child-timeline.rq' | relative_url }}). The [published query](https://github.com/Project-VIC-International/CAC-Ontology/blob/v{{ site.cac_ontology.version }}/example_SPARQL_queries/missing-child-timeline.rq) names each time separately.
- [Review the basics]({{ '/getting-started' | relative_url }}) or [choose another example]({{ '/examples' | relative_url }}).
- [Tell the community]({{ '/community' | relative_url }}) which details your team needs at handoff. Use fictional data only. Keep case records and identifying details out of public discussions.
