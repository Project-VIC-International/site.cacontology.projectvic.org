---
layout: default
title: Libraries and tools
description: Select a CASE/UCO SDK recipe, verify the target CAC version and choose tools to work with RDF and SHACL.
permalink: /resources/libraries
---

{% assign release = 'https://github.com/Project-VIC-International/CAC-Ontology/blob/v' | append: site.cac_ontology.version %}

# Libraries and tools

## CASE/UCO SDK

Project VIC supports the [CASE/UCO SDK]({{ site.cac_ontology.sdk_url }}) for building CASE, UCO and CAC Ontology knowledge graphs. Its Python, C#, Java and Rust bindings help applications produce JSON-LD. The SDK also supports extensions such as SOLVE-IT.

- [Choose a CAC modeling recipe]({{ '/developers/recipes' | relative_url }}) for a CyberTip, hotline referral, missing-child response or forensic provenance.
- [Model with AI]({{ '/developers/ai-modeling' | relative_url }}) using the Model Context Protocol (MCP) server for term discovery, recipes, validation and change proposals.
- [Read the SDK installation and usage guide]({{ site.cac_ontology.sdk_url }}/blob/v{{ site.cac_ontology.sdk_version }}/README.md) for your language.

**Check versions before exchanging data.** The public SDK v{{ site.cac_ontology.sdk_version }} targets CASE/UCO {{ site.cac_ontology.case_uco_version }} and CAC 3.1.0. For CAC {{ site.cac_ontology.version }}, compare generated terms with the [current reference]({{ site.cac_ontology.namespace }}/) and [run the target release checks]({{ '/examples' | relative_url }}#validation) on the graph. An SDK validation result applies to the vocabulary and rules it loaded.

Project VIC also uses an [internal SDK edition for warrant returns]({{ '/developers/recipes' | relative_url }}#warrant-returns). It helps adopters model provider returns as CASE/UCO/CAC knowledge graphs. Ask about that workflow through [Project VIC]({{ '/contact' | relative_url }}) without sending case data.

## Python tools

The [ontology repository's testing directory]({{ release | replace: '/blob/', '/tree/' }}/testing) includes tools for checking terms, testing queries and validating example graphs. Follow the [installation and validation guide]({{ '/resources/downloads' | relative_url }}#validation) with a clean Python 3.13 or 3.14 environment.

## Docker tools

The [Docker guide]({{ release }}/testing/DOCKER_README.md) explains how to supply a reviewed image digest for validation. It also covers optional local services such as Apache Jena Fuseki. The release checks can run without a database.

## SPARQL tools

Use an RDF library for a local file or load a graph into an authorized SPARQL endpoint to ask questions across records. The [query examples]({{ '/examples' | relative_url }}#featured-example-suites) cover timelines, relationships and aggregate reporting. The [public reference API]({{ site.cac_ontology.namespace }}/agents.html) serves static vocabulary data. Run queries on your own system.

## RDF libraries

These are additional tools for processing RDF and OWL. Check support for the file format and operations you need.

| Language | Tools |
| --- | --- |
| Python | RDFLib for graphs and queries, Owlready2 for OWL |
| Java | Apache Jena for RDF and SPARQL, OWL API for ontologies |
| JavaScript or TypeScript | rdf-ext for RDF/JS, N3.js for Turtle and N3 |
| .NET | dotNetRDF for RDF data |

## Validation tools

1. **Check syntax.** Parse Turtle locally with RDFLib or Apache Jena. The W3C RDF Validator accepts RDF/XML. Use only public test data with online validators.
2. **Check terms.** Verify the expanded identifiers and whether each one is a class, property or individual in the target vocabulary.
3. **Check constraints.** Load the appropriate Shapes Constraint Language (SHACL) rules. Test a valid graph and a copy with a known error. Review any missing fields against the source.
4. **Check meaning.** Compare each assertion to the underlying source and the [release review procedure]({{ release }}/docs/validation.md).

## Integration libraries

Consult the [CASE community](https://caseontology.org/) and [UCO project](https://unifiedcyberontology.org/) for their respective vocabularies. Use the [interoperability guide]({{ release }}/docs/interoperability.md) to check imports, term identifiers and inference settings across systems.

## Contributing libraries

Suggest a library through [GitHub issues](https://github.com/Project-VIC-International/CAC-Ontology/issues) or [contact the maintainers]({{ '/contact' | relative_url }}). Include its name, purpose, programming language, repository or documentation link and a short example with fictional data for review.

## Related resources

[Downloads]({{ '/resources/downloads' | relative_url }}) · [Reference materials]({{ '/resources/reference' | relative_url }}) · [All resources]({{ '/resources' | relative_url }})
