---
layout: default
title: Downloads
description: Get the CAC Ontology release, individual modules, graph files, validation tools and example queries.
permalink: /resources/downloads
---

{% assign tag = 'v' | append: site.cac_ontology.version %}
{% assign project = 'https://github.com/Project-VIC-International/CAC-Ontology' %}
{% assign release = project | append: '/blob/' | append: tag %}

# Downloads

## Ontology files

- **[Download the v{{ site.cac_ontology.version }} source archive (.zip)]({{ project }}/archive/refs/tags/{{ tag }}.zip)** for the ontology, validation rules, examples, queries and documentation.
- **[Download the reference graph (.ttl)]({{ site.cac_ontology.namespace }}/cacontology.ttl)** for offline vocabulary lookup. Verify its version and digest against the [build manifest]({{ site.cac_ontology.namespace }}/build-manifest.json).
- **[Get the training files]({{ '/examples' | relative_url }})** for a fictional missing-child exercise. You can follow the [investigator walkthrough]({{ '/investigators' | relative_url }}) without installing any tools.

### GitHub repository

To work with the release in Git, clone the matching tag from the [CAC Ontology repository]({{ project }}).

```bash
git clone --branch {{ tag }} https://github.com/Project-VIC-International/CAC-Ontology.git
cd CAC-Ontology
```

### Ontology modules

The [ontology directory]({{ project }}/tree/{{ tag }}/ontology) contains {{ site.cac_ontology.ontology_count }} Turtle files. The 53 vocabulary and integration files define the model. Another 50 files ending in `-shapes.ttl` contain SHACL validation rules. Browse the [class and property counts]({{ site.cac_ontology.namespace }}/statistics.html) or [search by name]({{ site.cac_ontology.namespace }}/entities-az.html).

| Area | Selected files |
| --- | --- |
| Semantic spine | [Class hierarchy]({{ release }}/ontology/cacontology-core-spine.ttl) and [spine shapes]({{ release }}/ontology/cacontology-core-spine-shapes.ttl) |
| Bridges | [gUFO]({{ release }}/ontology/cacontology-bridge-gufo.ttl), [CASE]({{ release }}/ontology/cacontology-bridge-case.ttl) and [UCO]({{ release }}/ontology/cacontology-bridge-uco.ttl) |
| Investigation and reporting | [Core]({{ release }}/ontology/cacontology-core.ttl), [hotlines]({{ release }}/ontology/cacontology-hotlines.ttl) and [US NCMEC]({{ release }}/ontology/cacontology-us-ncmec.ttl) |
| Domain modules | [International coordination]({{ release }}/ontology/cacontology-international.ttl), [production]({{ release }}/ontology/cacontology-production.ttl), [grooming]({{ release }}/ontology/cacontology-grooming.ttl) and [forensics]({{ release }}/ontology/cacontology-forensics.ttl) |
| Response and analysis | [Missing-child response]({{ release }}/ontology/cacontology-missing-child.ttl), [analytic claims]({{ release }}/ontology/cacontology-claims.ttl) and [communications]({{ release }}/ontology/cacontology-communications.ttl) |

### Example files

The [graph directory]({{ project }}/tree/{{ tag }}/examples_knowledge_graphs) includes Turtle and JSON-LD examples. Check the [conformance inventory]({{ release }}/docs/example-profiles.md) before selecting a test file.

## SPARQL queries

The [query directory]({{ project }}/tree/{{ tag }}/example_SPARQL_queries) includes {{ site.cac_ontology.sparql_suites }} files covering topics such as timelines, the conditioning phase, CaseLinker, legal outcomes and NCMEC reporting. [Run the timeline query]({{ '/developers' | relative_url }}#run-the-timeline-query) on the matching example graph.

## Software and tools

Project VIC supports the [CASE/UCO SDK]({{ site.cac_ontology.sdk_url }}) for application development in Python, C#, Java and Rust. Read the [CAC modeling recipes]({{ '/developers/recipes' | relative_url }}) for version compatibility and the [libraries guide]({{ '/resources/libraries' | relative_url }}) for other RDF tools.

## Validation

### Python tools

From the ontology repository root, activate a fresh virtual environment using Python **3.13 or 3.14**. Run the following sequence separately on both versions for release review. The audit needs network access. The first validation run also downloads pinned upstream vocabularies and verifies their digests.

```bash
python testing/audit_dependencies.py
python -m pip install --only-binary=:all: --require-hashes -r testing/requirements.txt
python -m pip check
python testing/validate_release.py
```

If a check fails, investigate the failure before using the output. Read [what the checks cover]({{ release }}/docs/validation.md) and [how to check one graph]({{ '/examples' | relative_url }}#validation).

### Docker validation

For Linux containers, follow the [Docker setup guide]({{ release }}/testing/DOCKER_README.md) to review and set `CAC_PYTHON_SHA256` and create the cache directory. Then run these commands from the checkout. The validator exits with the result of the checks.

```bash
docker compose -f testing/docker-compose.yaml config --images
docker compose -f testing/docker-compose.yaml run --rm pyshacl
```

## File formats

The ontology modules use Turtle. The repository supplies [JSON-LD contexts]({{ project }}/tree/{{ tag }}/contexts) for selected domains. If an application requires RDF/XML, use an RDF library to convert the graph and compare the resulting triples with the source.

## Documentation

Read the [user guide]({{ release }}/docs/user_doc.md), explore the [online reference]({{ site.cac_ontology.namespace }}/) or open [reference materials]({{ '/resources/reference' | relative_url }}) for architecture, design, product requirements and terminology.

## Releases

[Release notes]({{ '/releases' | relative_url }}) · [Tagged release]({{ project }}/releases/tag/{{ tag }}) · [All GitHub releases]({{ project }}/releases)

## Related resources

[Getting started]({{ '/getting-started' | relative_url }}) · [Examples]({{ '/examples' | relative_url }}) · [All resources]({{ '/resources' | relative_url }})
