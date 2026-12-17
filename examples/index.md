---
layout: default
title: Examples
description: Practice on a fictional missing-child timeline, browse released graphs and queries, and check which files conform to CAC shapes.
permalink: /examples
---

{% assign release = 'https://github.com/Project-VIC-International/CAC-Ontology/blob/v' | append: site.cac_ontology.version %}
{% assign graphs = release | append: '/examples_knowledge_graphs' %}
{% assign queries = release | append: '/example_SPARQL_queries' %}

# Examples & Gallery

## Start with a fictional case

A witness last saw a child at 15:05. Someone discovered the child was missing at 15:40. An officer received the report at 16:18. Which two times tell you how long it took for the report to reach the officer after discovery?

- [Reconstruct the timeline]({{ '/investigators' | relative_url }}) and compare your answer with the record.
- [Map each time to the right field]({{ '/ontologists' | relative_url }}) and check the meaning of each term.
- [Run the timeline query]({{ '/developers' | relative_url }}#run-the-timeline-query) and see how a missing link affects the result.

Download the [fictional graph (.ttl)]({{ '/examples/examples_knowledge_graphs/missing-child-response.ttl' | relative_url }}) and [timeline query (.rq)]({{ '/examples/example_SPARQL_queries/missing-child-timeline.rq' | relative_url }}) from this site. Compare them with the [source graph]({{ graphs }}/missing-child-response.ttl) and [source query]({{ queries }}/missing-child-timeline.rq) from CAC v{{ site.cac_ontology.version }}.

## Choose an example for your task

To explore published information in your browser, [try CaseLinker]({{ '/caselinker' | relative_url }}) and compare a result with the passage behind it. The downloadable examples below are separate training materials.

The [release inventory]({{ release }}/docs/example-profiles.md) lists **29 conforming files and 44 partial records**.

- **Conforming** files pass the release's data checks (SHACL). Use one to test an importer. Passing these checks does not establish the truth of a claim.
- **Partial** records have documented violations, such as missing required fields. Leave gaps visible when the source provides no answer.

### Featured example suites

The links open data and query files on GitHub. Examples based on public reports model what the publisher said. Some name individuals, including the Miami and Utah examples. They do not provide the underlying investigative files.

| Topic | Source | Graph | SPARQL query | Checks |
| --- | --- | --- | --- | --- |
| Missing-child response | Fictional | [Training case]({{ graphs }}/missing-child-response.ttl) | [Timeline]({{ queries }}/missing-child-timeline.rq) and [alert decisions]({{ queries }}/missing-child-alerts.rq) | Conforming |
| Analytic claims | Fictional | [Claims in Turtle]({{ graphs }}/analytic-claims.ttl) or [JSON-LD]({{ graphs }}/analytic-claims.jsonld) | [Claims]({{ queries }}/analytic-claims.rq) | Conforming |
| Safeguarding | Fictional | [Roles and safeguards]({{ graphs }}/safeguarding-example.ttl) | [Safeguarding]({{ queries }}/safeguarding.rq) | Conforming |
| Conditioning phase | Illustrative pattern | [Offense trajectory]({{ graphs }}/conditioning-phase-offense-trajectory-example.ttl) | [Conditioning]({{ queries }}/conditioning-phase-analytics.rq) | Conforming |
| CaseLinker | Illustrative pattern | [State machine]({{ graphs }}/caselinker-state-machine-extensions-example.ttl) | [CaseLinker]({{ queries }}/caselinker-state-machine-analytics.rq) | Conforming |
| Missing children and platform data | Public article | [Platform access]({{ graphs }}/police1-modern-missing-child-investigations-2026-example.ttl) | [Platforms]({{ queries }}/police1-modern-missing-child-investigations-2026-analytics.rq) | Partial |
| Missing-child rescue | Public press release | [Westchester operation]({{ graphs }}/westchester-missing-child-rescue-operation-2026-example.ttl) | [Rescue]({{ queries }}/westchester-missing-child-rescue-operation-2026-analytics.rq) | Partial |
| Undercover operations | Public press release | [Miami undercover case]({{ graphs }}/miami-icac-felipe-lopez-example.ttl) | [Undercover operations]({{ queries }}/miami-icac-felipe-lopez-analytics.rq) | Partial |
| Recidivism, registration and tip linkage | Public press release | [Utah case]({{ graphs }}/utah-dominic-christensen-example.ttl) | [Registry]({{ queries }}/utah-dominic-christensen-analytics.rq) | Partial |

The [changelog]({{ release }}/CHANGELOG.md) records when these examples first appeared. The Utah case dates to v2.2.0, undercover operations to v2.3.0, Westchester to v2.9.0, platform access to v2.10.0 and the conditioning and CaseLinker examples to v3.1.0. All links in the table open the v{{ site.cac_ontology.version }} files.

### Browse all examples

Explore [{{ site.cac_ontology.examples }} graph files]({{ release | replace: '/blob/', '/tree/' }}/examples_knowledge_graphs), [{{ site.cac_ontology.sparql_suites }} SPARQL files]({{ release | replace: '/blob/', '/tree/' }}/example_SPARQL_queries) and the [analytics demonstrations]({{ release | replace: '/blob/', '/tree/' }}/analytics_demonstration). The collection includes synthetic data and examples drawn from public sources. Read the comments at the top of each query file for any additional graphs it needs. Some files contain multiple queries. Run each operation separately with its prefix declarations.

For application development, follow a [CASE/UCO SDK modeling recipe]({{ '/developers/recipes' | relative_url }}) to build a JSON-LD graph. Check its terms and shapes against the target CAC release. The SPARQL files demonstrate questions you can ask after modeling.

## Example format

This shortened example adapts the [investigation lifecycle]({{ graphs }}/investigation-lifecycle.ttl) to show the action of receiving a CyberTip. Here `ex:` identifies fictional records and `cac:` identifies vocabulary terms. For validation, use the complete linked file. The example below omits the required facet that connects the action to details of the tip.

```turtle
@prefix cac: <https://cacontology.projectvic.org#> .
@prefix ex: <https://example.org/investigation/> .

ex:investigation-2024-001 a cac:CACInvestigation ;
    cac:hasStep ex:step-001 .

ex:step-001 a cac:ReceiveCybertipAction .
```

## Validation

Follow the [release setup instructions]({{ '/resources/downloads' | relative_url }}#validation) and run these checks from the ontology checkout. The first checks that the vocabulary terms exist. The second checks the fictional graph against the missing-child shapes.

```bash
python testing/check_undefined_terms.py examples_knowledge_graphs/missing-child-response.ttl
python -m pyshacl -s ontology/cacontology-missing-child-shapes.ttl examples_knowledge_graphs/missing-child-response.ttl
```

The published profile uses the combined CAC shapes. See the [validation guide]({{ release }}/docs/validation.md) for settings and the [migration notes]({{ release }}/docs/example-migration.md) for changes that can affect older queries.

## Historical downloads

The earlier training site distributed the files below. These snapshots preserve existing bookmarks and may use superseded terms. The v{{ site.cac_ontology.version }} profiles above apply to the tagged repository files only.

{% assign archive = site.static_files | sort: 'path' %}
<details>
  <summary>Archived Turtle graphs</summary>
  <ul>
    {% for file in archive %}
      {% if file.path contains '/examples/examples_knowledge_graphs/' and file.extname == '.ttl' and file.name != 'missing-child-response.ttl' %}
        <li><a href="{{ file.path | relative_url }}">{{ file.name | escape }}</a></li>
      {% endif %}
    {% endfor %}
  </ul>
</details>
<details>
  <summary>Archived SPARQL queries</summary>
  <ul>
    {% for file in archive %}
      {% if file.path contains '/examples/example_SPARQL_queries/' and file.extname == '.rq' and file.name != 'missing-child-timeline.rq' %}
        <li><a href="{{ file.path | relative_url }}">{{ file.name | escape }}</a></li>
      {% endif %}
    {% endfor %}
  </ul>
</details>

## Contributing examples

1. Pick a question and a documented source. Prefer a fictional example. Keep private case data and identifying details out of public contributions.
2. Include the graph, the expected result and a test showing what changes when a required fact is absent. Cite the source for each mapping.
3. Run the [release checks]({{ release }}/docs/validation.md), follow the [contribution guide](https://github.com/Project-VIC-International/CAC-Ontology/blob/main/CONTRIBUTING.md) and open a pull request.

## Related resources

[Getting started]({{ '/getting-started' | relative_url }}) · [Ontology]({{ '/ontology' | relative_url }}) · [Resources]({{ '/resources' | relative_url }})

## Support

For help with an example, read the [documentation]({{ '/ontology/documentation' | relative_url }}), search [GitHub issues](https://github.com/Project-VIC-International/CAC-Ontology/issues) or join the [community]({{ '/community' | relative_url }}).
