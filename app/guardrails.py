from typing import List, Dict, Any

# Lower default threshold to be more permissive for cosine similarities
# Normalized embeddings produce inner-product scores in [-1, 1]. 0.25
# is a reasonable default for semantic matches on short documents.
def validate(results: List[Dict[str, Any]], threshold: float = 0.25) -> bool:
    if not results:
        return False
    return results[0]["score"] >= threshold
