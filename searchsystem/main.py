from layers.query import process_query
from layers.typo import correct_spelling
from layers.embedding import get_embedding
from layers.retrieval import retrieve
from layers.filtering import build_filters
from layers.ranking import rerank
from utils.fetch_all_data import fetch_all_data

def search_pipeline(query, category=None, max_price=None, brand=None):
    
    
    corrected_query = correct_spelling(query)
    print("Corrected Query:", corrected_query)

    
    processed = process_query(corrected_query)
    clean_query = processed["clean_text"]
    print("Clean Query:", clean_query)
    
    query_vector = get_embedding(clean_query)
    print("Query Vector:", query_vector)
    
    filters = build_filters(category, max_price, brand)
    print("Filters:", filters)
    
    results = retrieve(query_vector, filters=filters)
    print(f"Retrieved {len(results)} results")
    
    final_results = rerank(clean_query, results)
    print("Reranked:", len(final_results))

    return final_results



if __name__ == "__main__":
    fetch_all_data()
    results = search_pipeline(
        "nik runing shos",
        category="Footwear",
        max_price=5000
    )

    for r in results[:5]:
        print(r["metadata"]["title"], r["rerank_score"])