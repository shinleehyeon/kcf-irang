import json

def extract_dicts(text):
    results = []
    for i, c in enumerate(text):
        if c == '{':
            count, j = 1, i + 1
            while j < len(text) and count:
                count += (text[j] == '{') - (text[j] == '}')
                j += 1
            if not count:
                try:
                    results.append(json.loads(text[i:j]))
                except:
                    pass
    return results[0] if results else {}

def extract_lists(text):
    results = []
    for i, c in enumerate(text):
        if c == '[':
            count, j = 1, i + 1
            while j < len(text) and count:
                count += (text[j] == '[') - (text[j] == ']')
                j += 1
            if not count:
                try:
                    results.append(json.loads(text[i:j]))
                except:
                    pass
    return results[0] if results else []
