from symspellpy import SymSpell
import os

base_dir = os.path.dirname(os.path.dirname(__file__))
dict_path = os.path.join(base_dir, "frequency_dictionary_en_82_765.txt")
sym_spell = SymSpell(max_dictionary_edit_distance=2, prefix_length=7)

sym_spell.load_dictionary(dict_path, 0, 1)

def correct_spelling(query: str):
    suggestions = sym_spell.lookup_compound(query, max_edit_distance=2)

    if suggestions:
        return suggestions[0].term
    return query