from sentence_transformers import SentenceTransformer
from typing import List
import numpy as np

# Local embedding model (no paid APIs)
model = SentenceTransformer("all-MiniLM-L6-v2")

def embed_texts(texts: List[str]) -> np.ndarray:
    return model.encode(texts, normalize_embeddings=True)

def embed_query(query: str) -> np.ndarray:
    return model.encode([query], normalize_embeddings=True)
