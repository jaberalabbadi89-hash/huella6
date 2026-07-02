import re
import os

with open('script.js', 'r', encoding='utf-8') as f:
    lines = f.read().split('\n')

ranges_to_extract = [
    (1, 2),       # currentLanguage (0-indexed: 1)
    (35, 209),    # translations
    (212, 374),   # backlogData
    (486, 798),   # fichasData
    (1254, 1255), # currentCardIndex
    (1255, 1267), # dialogCards
    (1269, 1281), # glossaryCards
    (1283, 1284), # activeDialogDeck
    (1345, 1363), # dragItems
    (1497, 1498), # videoPlaybackTimer
    (1498, 1499), # videoCurrentTime
    (1499, 1500), # videoDuration
    (1500, 1501), # isVideoPlaying
    (1501, 1502), # triggeredStops
    (1503, 1555), # videoStopQuestions
    (1803, 1804), # findFound
    (1844, 1856), # dragWordsData
    (1923, 1924)  # quizState
]

state_props = []

for start, end in ranges_to_extract:
    chunk = lines[start:end]
    chunk_str = '\n'.join(chunk)
    # Convert `const X = Y;` or `let X = Y;` to `AHCState.X = Y;`
    chunk_str = re.sub(r'^(?:const|let)\s+([a-zA-Z0-9_]+)\s*=', r'AHCState.\1 =', chunk_str, count=1)
    state_props.append(chunk_str)

state_file_content = "window.AHCState = {};\n\n" + "\n\n".join(state_props) + "\n"

variables = [
    "currentLanguage", "translations", "backlogData", "fichasData", 
    "currentCardIndex", "dialogCards", "glossaryCards", "activeDialogDeck", 
    "dragItems", "videoPlaybackTimer", "videoCurrentTime", "videoDuration", 
    "isVideoPlaying", "triggeredStops", "videoStopQuestions", "findFound", 
    "dragWordsData", "quizState"
]

for var in variables:
    # Inside state.js, replace RHS usages with AHCState.var. E.g. AHCState.activeDialogDeck = dialogCards; -> AHCState.dialogCards;
    # But carefully not replacing the LHS assignment.
    # Look for `= var` or `[var]`
    state_file_content = re.sub(r'(?<=[=\[\(,\s])' + var + r'\b(?!:)', f'AHCState.{var}', state_file_content)

# However, the LHS is `AHCState.var`, so it's already updated.
# Let's fix the regex to be safer for RHS replacement:
# Just replace any standalone variable that is not preceded by `AHCState.`
for var in variables:
    state_file_content = re.sub(r'(?<!AHCState\.)\b' + var + r'\b(?!\s*:)', f'AHCState.{var}', state_file_content)


with open('state.js', 'w', encoding='utf-8') as f:
    f.write(state_file_content)

# Now remove the extracted lines from script.js
lines_to_keep = []
for i, line in enumerate(lines):
    in_range = any(start <= i < end for start, end in ranges_to_extract)
    if not in_range:
        lines_to_keep.append(line)

new_script_content = '\n'.join(lines_to_keep)

# Replace usages in script.js
for var in variables:
    # Negative lookbehind for dot (obj.var) and negative lookahead for colon (var: )
    new_script_content = re.sub(r'(?<!\.)\b' + var + r'\b(?!\s*:)', f'AHCState.{var}', new_script_content)

with open('script.js', 'w', encoding='utf-8') as f:
    f.write(new_script_content)

with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

if 'state.js' not in html:
    html = html.replace('<script src="script.js', '<script src="state.js"></script>\n    <script src="script.js')

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(html)

print("State extraction complete.")
