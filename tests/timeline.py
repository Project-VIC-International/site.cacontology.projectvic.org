"""Check the fictional training record and its optional NCIC link offline."""
from datetime import datetime
from pathlib import Path

from rdflib import Graph, Namespace

DATA = Path(__file__).resolve().parents[1] / "examples"
MC = Namespace("https://cacontology.projectvic.org/missing-child#")
graph = Graph().parse(DATA / "examples_knowledge_graphs/missing-child-response.ttl")
query = (DATA / "example_SPARQL_queries/missing-child-timeline.rq").read_text(encoding="utf-8")
row, = graph.query(query)
assert [str(row[name]) for name in ("lastSeen", "discovered", "received", "entered")] == [
    f"2026-09-01T{time}:00-04:00" for time in ("15:05", "15:40", "16:18", "16:31")
]
received, discovered = (datetime.fromisoformat(str(t)) for t in (row.received, row.discovered))
assert (received - discovered).total_seconds() == 38 * 60
assert row.officer is not None

graph.remove((None, MC.entryForReport, row.report))
partial, = graph.query(query)
assert partial[:5] == row[:5]
assert partial.entered is None and partial.officer is None
print("One timeline, 38 minutes from discovery to receipt, missing entry stays unknown.")
