import re

with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Remove onclick from buttons in index.html
# e.g. onclick="setLanguage('es')"
html = re.sub(r'\s*onclick="[^"]*"', '', html)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(html)
print("Removed onclick from index.html")
