import spacy

nlp = spacy.load("en_core_web_sm")

def process_query(query: str):
    doc = nlp(query)

    tokens = [token.lemma_.lower() for token in doc if not token.is_stop]

    return {
        "clean_text": " ".join(tokens),
        "tokens": tokens
    }