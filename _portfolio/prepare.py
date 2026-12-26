"""Regenerate the two local rank tables with tiktoken 0.14.0, without model calls."""
import json
import re
from pathlib import Path

import tiktoken

target = Path(__file__).resolve().parents[1] / 'js' / 'ranks.js'
tables = {}
for name in ('cl100k_base', 'o200k_base'):
    enc = tiktoken.get_encoding(name)
    # These are the only possible pieces in the lab's input domain. Keeping
    # them in rank order preserves the relative priorities of pair merges.
    ranks = sorted(enc._mergeable_ranks.items(), key=lambda pair: pair[1])
    pieces = ' '.join(token.decode('ascii') for token, rank in ranks
                      if re.fullmatch(rb'[a-z]{1,16}|[0-9]{1,3}', token))
    tables[name] = pieces
target.write_text('// OpenAI tiktoken, restricted ASCII ranks. See /tiktoken-license.txt\n'
                  'window.joyRanks = ' + json.dumps(tables, separators=(',', ':')) + ';\n')
