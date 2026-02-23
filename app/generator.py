from typing import List, Dict, Any

def generate_answer(results: List[Dict[str, Any]]) -> str:
    # Document-grounded: return top retrieved chunk only (no hallucination)
    return results[0]["text"]
