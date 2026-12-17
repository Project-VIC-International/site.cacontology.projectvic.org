---
layout: default
title: Ontologists
description: Map four times to three records in a fictional CAC Ontology graph, then compare SHACL validation with a SPARQL query.
permalink: /ontologists
---

# Ontologists

An investigator needs to know how much time passed between discovery and receipt of a missing-child report. Model the [investigator’s handoff]({{ '/investigators' | relative_url }}) so another team can recover both times from the graph.

Allow about 20 minutes. You can read the mapping in your browser. To run the tests, follow the [local setup instructions]({{ '/getting-started' | relative_url }}#installation) and use a [SPARQL query tool]({{ '/resources/libraries' | relative_url }}#sparql-tools).

## Map the timeline

Open the [fictional graph]({{ '/examples/examples_knowledge_graphs/missing-child-response.ttl' | relative_url }}) from CAC Ontology v{{ site.cac_ontology.version }}. The prefix `mc:` expands to `{{ site.cac_ontology.namespace }}/missing-child#`. Find the three records below and match each time to its property. All four times share the offset UTC−04:00 on 1 September 2026.

| Record | Meaning | Property |
| --- | --- | --- |
| [LastSeenEvent]({{ site.cac_ontology.namespace }}/class-mclastseenevent.html) | Sighting at 15:05 | `uco-core:startTime` |
| [MissingChildReport]({{ site.cac_ontology.namespace }}/class-mcmissingchildreport.html) | Discovery at 15:40 | [`mc:discoveredMissingTime`]({{ site.cac_ontology.namespace }}/prop-mcdiscoveredmissingtime.html) |
| Same report | Receipt at 16:18 | `uco-action:startTime` |
| [NCICEntryAction]({{ site.cac_ontology.namespace }}/class-mcncicentryaction.html) | US National Crime Information Center (NCIC) entry at 16:31 | `uco-action:startTime` |

Follow [`mc:reportsLastSeenEvent`]({{ site.cac_ontology.namespace }}/prop-mcreportslastseenevent.html) from the report to the sighting. Both records identify the same child. Follow [`mc:entryForReport`]({{ site.cac_ontology.namespace }}/prop-mcentryforreport.html) from the entry back to the report. The two times on the report give the investigator an interval of **38 minutes**.

## Test the mapping

Use the [missing-child SHACL shapes](https://github.com/Project-VIC-International/CAC-Ontology/blob/v{{ site.cac_ontology.version }}/ontology/cacontology-missing-child-shapes.ttl) and [timeline query]({{ '/examples/example_SPARQL_queries/missing-child-timeline.rq' | relative_url }}) to check two changes. Start each test with a fresh local copy of the fictional graph.

1. Remove the offset `-04:00` from the discovery timestamp. The report shape requires a time zone on this `xsd:dateTimeStamp`. Expect a validation violation.
2. Remove just the statement linking the entry to its report. This three-part statement, or **triple**, is `ex:entry mc:entryForReport ex:report`. The shape allows the link to be absent. The query still returns the report, but `?entered` and `?officer` are **unbound**, meaning the query found no values for those variables.

The second test shows why it helps to check what a query can recover even when a graph passes validation. A blank entry time alone cannot establish whether an officer made the entry.

## Review the model

Compare the [published graph](https://github.com/Project-VIC-International/CAC-Ontology/blob/v{{ site.cac_ontology.version }}/examples_knowledge_graphs/missing-child-response.ttl) and [SPARQL query](https://github.com/Project-VIC-International/CAC-Ontology/blob/v{{ site.cac_ontology.version }}/example_SPARQL_queries/missing-child-timeline.rq) with the [module guide](https://github.com/Project-VIC-International/CAC-Ontology/blob/v{{ site.cac_ontology.version }}/docs/missing-child.md). Check each term’s definition and source before reusing the mapping.

- [Run the developer exercise]({{ '/developers' | relative_url }}) or [explore CASE/UCO SDK recipes]({{ '/developers/recipes' | relative_url }}).
- [Explore the ontology]({{ '/ontology' | relative_url }}) and [compare other examples]({{ '/examples' | relative_url }}).
- [Explore published records in CaseLinker]({{ '/caselinker' | relative_url }}). Choose a claim and follow the links back to its source passage. Which parts of the mapping does the passage support?
- [Propose a change]({{ '/community' | relative_url }}) with the term, source, fictional example and expected query result.
