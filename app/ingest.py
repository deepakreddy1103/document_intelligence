import os
from typing import List, Dict

def load_documents(folder_path: str) -> List[Dict[str, str]]:
    """Load .txt documents from a folder."""
    documents: List[Dict[str, str]] = []
    for file in os.listdir(folder_path):
        if file.endswith(".txt"):
            full_path = os.path.join(folder_path, file)
            with open(full_path, "r", encoding="utf-8") as fp:
                text = fp.read()
            documents.append({"text": text, "source": file})
    return documents
