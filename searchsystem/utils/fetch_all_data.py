from pinecone import Pinecone
from config import PINECONE_API_KEY, PINECONE_INDEX_NAME

print("PINECONE_API_KEY_UTILS:", PINECONE_API_KEY)
print("PINECONE_INDEX_NAME_UTILS:", PINECONE_INDEX_NAME)
pc = Pinecone(api_key=PINECONE_API_KEY)
index = pc.Index(PINECONE_INDEX_NAME)


def fetch_all_data():
    all_data = []

    # Step 1: List all IDs
    id_list = []

    for ids in index.list():
        id_list.extend(ids)

    # Step 2: Fetch in batches (important)
    batch_size = 100

    for i in range(0, len(id_list), batch_size):
        batch_ids = id_list[i:i + batch_size]

        response = index.fetch(ids=batch_ids)

        for item_id, item in response["vectors"].items():
            metadata = item.get("metadata", {})
            all_data.append(metadata)

    # 🔥 PRINT ALL DATA (NO VECTOR)
    print("\n--- ALL PRODUCTS IN DB ---\n")

    for data in all_data:
        print(data)

    return all_data