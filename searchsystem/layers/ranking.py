from sentence_transformers import CrossEncoder
from config import RE_RANKING_MODEL

reranker = CrossEncoder(RE_RANKING_MODEL)

def rerank(query, results):
    pairs = []

    for item in results:
        text = item["metadata"].get("title", "")
        pairs.append((query, text))

    scores = reranker.predict(pairs)

    for i, item in enumerate(results):
        item["rerank_score"] = float(scores[i])

    results.sort(key=lambda x: x["rerank_score"], reverse=True)

    return results