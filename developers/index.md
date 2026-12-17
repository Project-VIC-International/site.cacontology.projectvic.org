---
layout: default
title: Developers
permalink: /developers
description: Run a SPARQL query on a fictional missing-child report, map timestamps with the CASE/UCO SDK and verify the results against the CAC Ontology release.
---

# Developers

Can your importer tell when a child was last seen, when someone noticed the absence and when the report reached an officer? Use the same fictional report as the [investigators]({{ '/investigators' | relative_url }}) and [ontologists]({{ '/ontologists' | relative_url }}) to test the answer.

## Run the timeline query

Save the [fictional graph (Turtle)]({{ '/examples/examples_knowledge_graphs/missing-child-response.ttl' | relative_url }}) and [timeline query (SPARQL)]({{ '/examples/example_SPARQL_queries/missing-child-timeline.rq' | relative_url }}) together. Load the graph into your local RDF tool and run the query against its default graph.

If you use Python, follow the [release setup instructions](https://github.com/Project-VIC-International/CAC-Ontology/blob/v{{ site.cac_ontology.version }}/docs/validation.md) for Python 3.13 or 3.14. The locked dependencies include RDFLib. Run this in the folder with the two downloads.

```python
from pathlib import Path
from rdflib import Graph

graph = Graph().parse("missing-child-response.ttl", format="turtle")
query = Path("missing-child-timeline.rq").read_text(encoding="utf-8")
rows = graph.query(query)
print(rows.serialize(format="csv").decode("utf-8"))
```

Expect **one row** for the report and child, with four times on 1 September 2026 (UTC-04:00).

| Event | Variable | Time |
| --- | --- | --- |
| Witness last saw the child | `?lastSeen` | 15:05 |
| Someone discovered the child was missing | `?discovered` | 15:40 |
| Officer received the report | `?received` | 16:18 |
| Officer made the National Crime Information Center (NCIC) Missing Person File entry | `?entered` | 16:31 |

Discovery to receipt took **38 minutes**. If your system reports 73 minutes, check whether it used the sighting as the start time.

**Test a missing link.** In a copy of the graph, remove just `mc:entryForReport ex:report ;` from `ex:entry`. Run the query again. The report still appears. Both `?entered` and `?officer` are blank because the query can no longer connect the entry to this report. Preserve those unknowns on export.

## Map a source field

Project VIC supports the [CASE/UCO SDK]({{ site.cac_ontology.sdk_url }}) for building knowledge graphs in Python, C#, Java and Rust. Choose a [CAC modeling recipe]({{ '/developers/recipes' | relative_url }}) or follow the [AI-assisted workflow]({{ '/developers/ai-modeling' | relative_url }}).

1. **Identify the event.** Ask the source owner what a column such as `reported_at` means. Keep a reference to the source field and preserve its original precision and time zone.
2. **Check the declaration.** In the [missing-child guide](https://github.com/Project-VIC-International/CAC-Ontology/blob/v{{ site.cac_ontology.version }}/docs/missing-child.md), report receipt uses `uco-action:startTime`. [Discovery time]({{ site.cac_ontology.namespace }}/prop-mcdiscoveredmissingtime.html) belongs on the report as `mc:discoveredMissingTime` and requires a time zone.
3. **Link the records.** Keep stable identifiers for the report, child and sighting. Connect the report to its sighting with `mc:reportsLastSeenEvent`. Use the [namespace guide](https://github.com/Project-VIC-International/CAC-Ontology/blob/v{{ site.cac_ontology.version }}/docs/namespaces-and-prefixes.md) to expand each prefix.
4. **Test the exchange.** Export JSON-LD with the SDK, load it into an empty graph and repeat the query. Compare the identifiers and all four instants with the Turtle result.

## Serialization

Turtle (`.ttl`) and JSON-LD both represent an RDF graph. Turtle is convenient for reading [short examples]({{ '/examples' | relative_url }}), and the SDK produces JSON-LD for applications. When comparing exports, expand the identifiers and compare values, datatypes and connections. Lines and field order can change across formats.

For the underlying class structure, see [how the semantic spine connects to CASE, UCO and gUFO]({{ '/ontology' | relative_url }}).

## Validation

[SDK v{{ site.cac_ontology.sdk_version }}]({{ site.cac_ontology.sdk_url }}/tree/v{{ site.cac_ontology.sdk_version }}) bundles CAC 3.1.0. This site targets CAC **{{ site.cac_ontology.version }}**, with CASE/UCO {{ site.cac_ontology.case_uco_version }} and gUFO {{ site.cac_ontology.gufo_version }}. Check any difference against the [release declarations and shapes](https://github.com/Project-VIC-International/CAC-Ontology/tree/v{{ site.cac_ontology.version }}/ontology). If a typed builder lacks a current term, use the SDK's generic graph API with the verified identifier.

From the root of the prepared CAC Ontology checkout, run `python testing/check_undefined_terms.py my-data.ttl` on your Turtle export. Run the applicable SHACL shapes separately to test constraints. Compare the result with the [example conformance inventory](https://github.com/Project-VIC-International/CAC-Ontology/blob/v{{ site.cac_ontology.version }}/docs/example-profiles.md) before using another example as a test fixture. Some examples preserve incomplete source records.

## More examples and contributions

Explore the [example gallery]({{ '/examples' | relative_url }}), [graph files](https://github.com/Project-VIC-International/CAC-Ontology/tree/v{{ site.cac_ontology.version }}/examples_knowledge_graphs), [SPARQL queries](https://github.com/Project-VIC-International/CAC-Ontology/tree/v{{ site.cac_ontology.version }}/example_SPARQL_queries) and [project presentation]({{ site.cac_ontology.presentation_url }}).

If a mapping is missing, [open an issue](https://github.com/Project-VIC-International/CAC-Ontology/issues) with a synthetic example, the expected query result and the versions you tested. Review the [contribution guide](https://github.com/Project-VIC-International/CAC-Ontology/blob/main/CONTRIBUTING.md) before submitting a change.
