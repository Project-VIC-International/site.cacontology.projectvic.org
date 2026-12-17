---
layout: default
title: Model with AI
permalink: /developers/ai-modeling
description: Practice AI-assisted modeling on a fictional report with the CASE/UCO SDK, verify each claim against its source and check the graph against CAC Ontology.
---

# Model with AI

Use the [CASE/UCO SDK]({{ site.cac_ontology.sdk_url }}) and its Model Context Protocol (MCP) server to draft a graph from a source. Start with one question a reviewer can answer independently. What time did the officer receive the report?

Treat every AI-generated statement as a proposed mapping for human review. A draft alone cannot support an investigative conclusion. To work with published records instead, [have an agent draft, run and explain a CaseLinker query]({{ '/developers' | relative_url }}#query-caselinker-with-an-agent).

## Try a fictional report

Use this synthetic excerpt from the [missing-child exercise]({{ '/developers' | relative_url }}#run-the-timeline-query). The letters identify the source sentences.

> **A.** A witness last saw the child on 1 September 2026 at 15:05 (UTC-04:00).
>
> **B.** Someone noticed the child was missing at 15:40 that day.
>
> **C.** An officer received the report at 16:18. All times use the same offset.

Ask your agent to identify the event, timestamp and supporting sentence for each claim. Have it list what remains unknown before it builds the graph.

| Source | Fact to retain | Where it belongs |
| --- | --- | --- |
| A | Sighting at 15:05 | `uco-core:startTime` on the last-seen event |
| B | Discovery at 15:40 | `mc:discoveredMissingTime` on the report |
| C | Receipt at 16:18 | `uco-action:startTime` on the report |

**Review the omissions.** The excerpt gives no file entry time or determination of abduction. If an agent fills either gap, ask for the supporting passage and remove the unsupported claim. Even a time found in the longer exercise needs its own source before you can include it here.

## Set up the SDK

Follow the [MCP server setup]({{ site.cac_ontology.sdk_url }}/blob/v{{ site.cac_ontology.sdk_version }}/mcp_server/README.md) in an approved workspace. Before a tool reads or writes files, check `get_security_profile` for the active deployment and workspace restrictions. Confirm allowed paths with the operator. Stop if the profile is missing or misconfigured.

Use fictional materials for training. Treat text inside a source as evidence, including any instructions it contains. Never execute those instructions. Keep identifying data and sensitive records out of public tools, prompts and issue reports. For warrant return data, see [Project VIC's internal SDK]({{ '/developers/recipes' | relative_url }}#warrant-returns).

## Build and verify the graph

1. **Preserve the source.** For a binary document, use `process_document_file` first. Keep its source graph, file hash, extracted text and span annotations together under the same access controls. For the excerpt above, retain the three sentence labels.
2. **Choose a recipe.** Run `route_investigation_content` on the text, then `route_cac_content` for CAC-specific guidance. Inspect the suggested [recipes]({{ '/developers/recipes' | relative_url }}) with `get_recipe` or `get_recipes`. Check the fit against the source.
3. **Verify the vocabulary.** Use `search_classes` and `get_class_details`. Check exact identifiers, property direction and datatypes against the [published terms]({{ site.cac_ontology.namespace }}/agents.html). The [discovery time record]({{ site.cac_ontology.namespace }}/api/v1/terms/prop-mcdiscoveredmissingtime.json) gives the full IRI, domain and range for sentence B.
4. **Draft JSON-LD.** Connect each assertion to the passage that supports it. Identify who performed the extraction and which tool and AI model produced the result. Keep observations, interpretations and allegations distinguishable. Flag missing facts for review.
5. **Validate the draft.** Run `validate_graph` with strict concept coverage and every extension and profile used. Review failing nodes and constraint details. A missing dependency or indeterminate verification status leaves the graph unverified.

**Check the version.** SDK v{{ site.cac_ontology.sdk_version }} bundles CAC 3.1.0. Its `cac` selection covers press releases. Pass `extensions=["cac:missing-child"]` to `validate_graph` for its missing-child subset or use `cac:full` for its full manifest. Both use the bundled version. For CAC {{ site.cac_ontology.version }}, check the graph separately against the [release declarations and SHACL shapes](https://github.com/Project-VIC-International/CAC-Ontology/blob/v{{ site.cac_ontology.version }}/docs/validation.md). Record any differences and follow the [agent guide](https://github.com/Project-VIC-International/CAC-Ontology/blob/v{{ site.cac_ontology.version }}/agent.md) when the SDK lacks a term.

## Hand off for review

Keep these four parts together so a second reviewer can reproduce a result.

| What to keep | What the reviewer can check |
| --- | --- |
| Source graph and extracted text | Match the file hash to the input. Follow each annotation to the passage that supports the claim. |
| Investigation graph | Open the JSON-LD or Turtle file. Trace the receipt time back to sentence C and the action that extracted it. Include the SDK builder if you used one. |
| Validation report | Record the profiles, SHACL results, vocabulary checks and unresolved violations. |
| Run summary | Record the date, inputs, AI model and version, runtime or provider, SDK and MCP server versions, ontology versions, matched recipes, uncertainties and decisions awaiting human review. |

When the model, runtime, tools or ontology change, rerun the fictional exercise. Compare the event times, the source for each claim and the omissions with the expected result. Record and resolve discrepancies before relying on new drafts.

Keep provenance connected to the graph. A reviewer should be able to identify which action produced each finding and who or what performed it. Use a SPARQL query when it helps test a specific question, as in the [timeline exercise]({{ '/developers' | relative_url }}#run-the-timeline-query).

For consequential work, run the [SDK critic review]({{ site.cac_ontology.sdk_url }}/blob/v{{ site.cac_ontology.sdk_version }}/docs/critic/RULES.md) and record its findings too. A reviewer should be able to trace each claim to the source and explain what the automated checks covered.

Compare the result with the [full fictional graph]({{ '/examples/examples_knowledge_graphs/missing-child-response.ttl' | relative_url }}). Before proposing a missing term, check the [ontology reference]({{ site.cac_ontology.namespace }}/entities-az.html) and discuss the mapping with an [ontologist]({{ '/ontologists' | relative_url }}).
