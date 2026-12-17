---
layout: default
title: Resources
description: Find CAC Ontology training, downloads, publications and software for your next task.
permalink: /resources
---

{% assign release = 'https://github.com/Project-VIC-International/CAC-Ontology/blob/v' | append: site.cac_ontology.version %}

# Resources

## Quick access

| I want to… | Start here |
| --- | --- |
| Teach a team | [Presentations]({{ '/resources/presentations' | relative_url }}) and the [overview slides]({{ site.cac_ontology.presentation_url }}) |
| Work through a case | [Examples and gallery]({{ '/examples' | relative_url }}) |
| Look up a concept | [Entities A–Z]({{ site.cac_ontology.namespace }}/entities-az.html) and [reference materials]({{ '/resources/reference' | relative_url }}) |
| Use the release offline | [Downloads and validation]({{ '/resources/downloads' | relative_url }}) |
| Build an application | [Libraries and tools]({{ '/resources/libraries' | relative_url }}) |
| Cite the ontology | [Publications and citation guidance]({{ '/resources/publications' | relative_url }}) |

## Examples and tutorials

Start with the [introductory guide]({{ '/getting-started' | relative_url }}) or take one question through three roles. In the fictional missing-child case, [investigators reconstruct the timeline]({{ '/investigators' | relative_url }}), [ontologists identify the fields]({{ '/ontologists' | relative_url }}) and [developers query the graph]({{ '/developers' | relative_url }}#run-the-timeline-query).

Explore the [released example graphs and SPARQL files]({{ '/examples' | relative_url }}#browse-all-examples), then review the [analytics demonstrations]({{ release | replace: '/blob/', '/tree/' }}/analytics_demonstration).

## Documentation

The [online ontology reference]({{ site.cac_ontology.namespace }}/) lists the vocabulary by topic. For a closer look at the v{{ site.cac_ontology.version }} design, read the [architecture]({{ release }}/docs/architecture.md), [design principles]({{ release }}/docs/design.md), [user guide]({{ release }}/docs/user_doc.md), [product requirements]({{ release }}/docs/PRD.md) and [glossary]({{ release }}/docs/glossary.md).

## Tools and software

Project VIC supports the [CASE/UCO SDK]({{ site.cac_ontology.sdk_url }}) for developers. Try a [CAC modeling recipe]({{ '/developers/recipes' | relative_url }}), [model with AI]({{ '/developers/ai-modeling' | relative_url }}) using the SDK's Model Context Protocol server or [query the vocabulary directly]({{ site.cac_ontology.namespace }}/agents.html). Follow the [Python and Docker instructions]({{ '/resources/downloads' | relative_url }}#validation) to run the release checks.

## Related projects

CAC v{{ site.cac_ontology.version }} uses [CASE](https://caseontology.org/) and the [Unified Cyber Ontology](https://unifiedcyberontology.org/) at version {{ site.cac_ontology.case_uco_version }}. Explore the [CASE](https://github.com/casework/CASE) and [UCO](https://github.com/ucoProject) projects on GitHub. [Project VIC International](https://www.projectvic.org/) builds tools including VICTrace on this shared vocabulary.

## Support resources

[Join the community]({{ '/community' | relative_url }}), [contact the project]({{ '/contact' | relative_url }}) or [report a problem on GitHub](https://github.com/Project-VIC-International/CAC-Ontology/issues). Keep case information out of public reports.

## Additional resources

[Releases]({{ '/releases' | relative_url }}) · [Contributing guidelines](https://github.com/Project-VIC-International/CAC-Ontology/blob/main/CONTRIBUTING.md) · [Apache License 2.0]({{ release }}/license.md)
