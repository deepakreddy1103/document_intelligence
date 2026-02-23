import faiss
import numpy as np
from typing import List, Dict, Any

class VectorStore:
    def __init__(self, dimension: int):
        # Inner Product index (works well with normalized embeddings)
        self.index = faiss.IndexFlatIP(dimension)
        self.text_chunks: List[str] = []
        self.metadata: List[str] = []

    def add(self, embeddings: np.ndarray, chunks: List[str], sources: List[str]) -> None:
        if len(chunks) != len(sources):
            raise ValueError("chunks and sources must be same length")
        emb = np.array(embeddings).astype("float32")
        self.index.add(emb)
        self.text_chunks.extend(chunks)
        self.metadata.extend(sources)

    def search(self, query_embedding: np.ndarray, top_k: int = 3) -> List[Dict[str, Any]]:
        q = np.array(query_embedding).astype("float32")
        scores, indices = self.index.search(q, top_k)
        results: List[Dict[str, Any]] = []
        for idx, score in zip(indices[0], scores[0]):
            if idx == -1:
                continue
            results.append({
                "text": self.text_chunks[idx],
                "source": self.metadata[idx],
                "score": float(score),
            })
        return results
