from typing import List

def fixed_chunk(text: str, size: int = 500, overlap: int = 50) -> List[str]:
    """Split long text into overlapping fixed-size chunks."""
    if size <= 0:
        raise ValueError("size must be > 0")
    if overlap < 0 or overlap >= size:
        raise ValueError("overlap must be >= 0 and < size")

    chunks: List[str] = []
    step = size - overlap
    for i in range(0, len(text), step):
        chunk = text[i:i + size]
        if chunk.strip():
            chunks.append(chunk)
    return chunks
