"""Independent tiktoken reference values for the browser lab, sent as JSON."""
import json
import random
import string

import tiktoken


def examples():
    names = [
        'x', 'zxq', 'k9x', 'qzvax', 'tokenizer', 'abcdefghijklmnop',
        'us11223344', 'joigy', 'language', 'processor', 'neural', 'foo',
        'q1234567890', 'attention', 'invisible', 'a1b2c3d4e5f6g7h8',
        'research', 'abacus',
    ]
    rng = random.Random(31)
    for i in range(240):
        alphabet = string.ascii_lowercase + string.digits * (i % 3)
        first = rng.choice(string.ascii_lowercase)
        rest = ''.join(rng.choices(alphabet, k=rng.randint(0, 15)))
        names.append(first + rest)
    return sorted(set(names))


def reference(encoding, name):
    pieces = [encoding.decode([token]) for token in encoding.encode(name)]
    prompt = f'{name} = 3\n{name} + 2 = ?'
    return [pieces, len(encoding.encode(prompt))]


if __name__ == '__main__':
    result = {}
    names = examples()
    for key in ('cl100k_base', 'o200k_base'):
        encoding = tiktoken.get_encoding(key)
        result[key] = {name: reference(encoding, name) for name in names}
    print(json.dumps(result))
