---
layout: default
title: Reference materials
description: Look up CAC terms, check namespace declarations and use the public JSON reference.
permalink: /resources/reference
---

{% assign release = 'https://github.com/Project-VIC-International/CAC-Ontology/blob/v' | append: site.cac_ontology.version %}

# Reference materials

## Documentation

Use the [A–Z index]({{ site.cac_ontology.namespace }}/entities-az.html) to check a name, [topics]({{ site.cac_ontology.namespace }}/ontologies.html) to explore a subject or [checking rules]({{ site.cac_ontology.namespace }}/entities-tree-shapes.html) to inspect constraints. The [project overview]({{ '/ontology' | relative_url }}) explains how the modules fit together.

### Repository documentation

The v{{ site.cac_ontology.version }} repository includes the [architecture]({{ release }}/docs/architecture.md), [design]({{ release }}/docs/design.md), [user guide]({{ release }}/docs/user_doc.md), [product requirements]({{ release }}/docs/PRD.md) and [glossary]({{ release }}/docs/glossary.md).

## Quick reference

### Namespace structure

A prefix is shorthand. Compare the complete identifier (IRI) when two sources use different prefixes. For instance, `cac:` here and `cacontology:` in the [module guide]({{ '/ontology' | relative_url }}#namespace-and-prefixes) both refer to the core investigation vocabulary.

| Prefix | Namespace | Example |
| --- | --- | --- |
| `cac:` | `https://cacontology.projectvic.org#` | `cac:CACInvestigation` |
| `cac-core:` | `https://cacontology.projectvic.org/core#` | `cac-core:Event` |
| `mc:` | `https://cacontology.projectvic.org/missing-child#` | `mc:MissingChildReport` |

Keep term identifiers unversioned. Pin imports to a release using the version IRIs. Some modules use a `cacontology-{module}:` prefix. Check the [namespace guide]({{ release }}/docs/namespaces-and-prefixes.md) and the actual Turtle declaration before using a term.

### Example usage

In the [fictional missing-child graph]({{ release }}/examples_knowledge_graphs/missing-child-response.ttl), the report records two different times. This excerpt omits required details, including the `mc:missingChild` link. Use the full file for validation.

```turtle
@prefix ex: <https://example.org/missing-child/> .
@prefix mc: <https://cacontology.projectvic.org/missing-child#> .
@prefix uco-action: <https://ontology.unifiedcyberontology.org/uco/action/> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .

ex:report a mc:MissingChildReport ;
    mc:discoveredMissingTime "2026-09-01T15:40:00-04:00"^^xsd:dateTimeStamp ;
    uco-action:startTime "2026-09-01T16:18:00-04:00"^^xsd:dateTime .
```

The first value records [discovery]({{ site.cac_ontology.namespace }}/prop-mcdiscoveredmissingtime.html). The second records receipt of the report. [Map the full timeline]({{ '/ontologists' | relative_url }}) to see how the sighting and file entry fit in.

## Standards and specifications

The [interoperability guide]({{ release }}/docs/interoperability.md) records the dependency versions for [CASE](https://caseontology.org/) and [Unified Cyber Ontology](https://unifiedcyberontology.org/) (both {{ site.cac_ontology.case_uco_version }}) and for gUFO ({{ site.cac_ontology.gufo_version }}). The Resource Description Framework (RDF) represents statements. The Web Ontology Language (OWL) describes the model. Shapes Constraint Language (SHACL) checks data against declared constraints.

## Guides and tutorials

[Get started]({{ '/getting-started' | relative_url }}), [choose a graph and query]({{ '/examples' | relative_url }}), [follow an SDK recipe]({{ '/developers/recipes' | relative_url }}) or [model with AI]({{ '/developers/ai-modeling' | relative_url }}). Review the [validation guide]({{ release }}/docs/validation.md) before exchanging results.

## API reference

To look up the discovery field from software, open the [JSON topic index]({{ site.cac_ontology.namespace }}/api/v1/index.json), follow the [missing-child topic]({{ site.cac_ontology.namespace }}/api/v1/topics/missing-child.json) and find the exact IRI `https://cacontology.projectvic.org/missing-child#discoveredMissingTime`. Read the [term record]({{ site.cac_ontology.namespace }}/api/v1/terms/prop-mcdiscoveredmissingtime.json) for its definition, source and version.

Use the [OpenAPI description]({{ site.cac_ontology.namespace }}/openapi.json) and [agent guide]({{ site.cac_ontology.namespace }}/agents.html) for read-only vocabulary lookups. Keep case information local. To run SPARQL, [download the reference graph]({{ '/resources/downloads' | relative_url }}) and use your own RDF software.

The [CASE/UCO SDK]({{ site.cac_ontology.sdk_url }}) provides application APIs in Python, C#, Java and Rust. See [libraries and tools]({{ '/resources/libraries' | relative_url }}) for supported versions and validation options.

## Related resources

[Downloads]({{ '/resources/downloads' | relative_url }}) · [Libraries]({{ '/resources/libraries' | relative_url }}) · [All resources]({{ '/resources' | relative_url }})
