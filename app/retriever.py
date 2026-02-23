from typing import List, Dict, Any
from app.embeddings import embed_query
from app.vector_store import VectorStore

def retrieve(query: str, vector_store: VectorStore, top_k: int = 3) -> List[Dict[str, Any]]:
    query_vec = embed_query(query)
    return vector_store.search(query_vec, top_k=top_k)
