---
layout: default
title: CaseLinker
permalink: /caselinker
description: Ask a question about published records in CaseLinker, compare case graphs and follow an answer back to the text that supports it.
---

{% assign app = 'https://caselinker.up.railway.app' %}

# Explore published cases with CaseLinker

[Open CaseLinker]({{ app }}/) to ask questions about public agency and court records in a browser. CaseLinker connects records using CASE, UCO and CAC Ontology. You can try this exercise without installing software or writing code.

> **Use public material only.** Keep active cases, names from your files, private identifiers and warrant returns out of CaseLinker and public AI tools. The [fictional training case]({{ '/investigators' | relative_url }}) stays separate. Some published records contain sensitive descriptions.

## Try a question

On the CaseLinker home page, select a suggested question under **Ask the graph** or type your own. These two exercises use public examples from the site.

- [Find Florida CyberTip cases]({{ app }}/analysis?q=Which+Florida+cases+started+with+a+CyberTip%2C+and+what+platforms+appear+in+them%3F). Which platforms do the published reports mention? Pick one result and check whether the text actually says a tip started the investigation.
- [Compare agencies in Texas Snapchat cases]({{ app }}/analysis?q=Which+agencies+appear+most+often+in+Texas+cases+involving+Snapchat%3F). Which agencies appear most often? Check whether the source describes an agency leading the investigation or assisting another agency.

On **Analysis**, check the question and select **Ask** if it has not run. CaseLinker translates the question into SPARQL, a query language for graphs. Read the query and any limit shown above the **Answer**. For example, the Florida question can return just the first 50 matches. Use **Show passages** when available. For a list of cases, copy one case ID into **Explore** and follow its source. If the passage only mentions a tip, leave the starting event unresolved. A missing result can also mean a detail was never published or extracted.

## Follow the source

1. **Investigators and analysts.** Use [Search]({{ app }}/search) to narrow the collection. Record the filters and case identifier. In [Audit]({{ app }}/audit), compare an extracted value with the exact words in the source. Check what the [publishing agency]({{ app }}/sources) reported before relying on a result.
2. **Ontologists.** [Open an example in Explore]({{ app }}/explore?case=wy_dci_2023_004). Follow the identifiers from the case to an investigative step, then to its provenance and the passage. Compare the relationship with its definition in the [CAC term dictionary]({{ site.cac_ontology.namespace }}/entities-az.html). Note any missing source link.
3. **Developers.** In [Graph]({{ app }}/patterns), load two cases, compare their steps and inspect the query. From Analysis, use **Open in Graph** to examine a generated query. Check whether it counts distinct cases or every matching step. Try the [CASE/UCO SDK agent exercise]({{ '/developers' | relative_url }}#query-caselinker-with-an-agent) to run a reviewed query and explain the result.

## Check your answer

Write down the question, date, filters, case identifier, source passage and what the passage leaves uncertain. Ask a colleague to reproduce the answer. If a result changes, compare the queries and the [sources included]({{ app }}/sources) before drawing conclusions about trends. The published cases represent one collection, and reporting practices vary by agency.

For a fixed answer you can check offline, return to the [four-event timeline]({{ '/developers' | relative_url }}#run-the-timeline-query).

## About CaseLinker

CaseLinker was built independently by Mrinaal Ramachandran during his graduate studies at UMass Amherst, using the open CASE, UCO and CAC Ontology standards. CaseLinker was designed as a research system for cross-case analysis, to study how technology-facilitated exploitation unfolds and evolves across cases and time. Project VIC International has since adopted CaseLinker into its production knowledge graphs, where it supports the CAC Ontology training shown here. Source: [mrinaalr/CaseLinker](https://github.com/mrinaalr/CaseLinker)
