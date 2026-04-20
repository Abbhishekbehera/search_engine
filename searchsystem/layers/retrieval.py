from pinecone import Pinecone
# from ..config import PINECONE_API_KEY, PINECONE_INDEX_NAME
from config import PINECONE_API_KEY, PINECONE_INDEX_NAME

print("PINECONE_API_KEY:", PINECONE_API_KEY)
print("PINECONE_INDEX_NAME:", PINECONE_INDEX_NAME)
pc = Pinecone(api_key=PINECONE_API_KEY)
index = pc.Index(PINECONE_INDEX_NAME)

def retrieve(query_vector, top_k=50, filters=None):
    response = index.query(
        vector=query_vector,
        top_k=top_k,
        include_metadata=True,
        filter=filters or {}
    )
    return response["matches"]