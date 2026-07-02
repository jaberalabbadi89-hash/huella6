import re
import os

files = ["style.css", "custom-style.css", "h5p-overrides.css"]

color_map = {
    "#ffffff": "var(--bg-primary)",
    "#F4F1E9": "var(--bg-secondary)",
    "#222A1A": "var(--text-primary)",
    "#65705C": "var(--text-secondary)",
    "#4F9447": "var(--accent-green)",
    "#2F6D36": "var(--accent-green-hover)",
    "#EAF1E6": "var(--accent-green-light)",
    "#9B4D39": "var(--tag-high)",
    "#C9893F": "var(--tag-medium)",
    "#E1D7C0": "var(--border-color)",
    "#0f172a": "var(--video-bg-dark)",
    "#020617": "var(--video-bg-darker)"
}

spacing_map = {
    "4px": "var(--spacing-xs)",
    "8px": "var(--spacing-sm)",
    "12px": "var(--spacing-md)",
    "15px": "var(--spacing-ml)",
    "16px": "var(--spacing-lg)",
    "20px": "var(--spacing-xl)",
    "24px": "var(--spacing-2xl)",
    "30px": "var(--spacing-3xl)",
    "40px": "var(--spacing-4xl)"
}

radius_map = {
    "4px": "var(--radius-sm)",
    "6px": "var(--radius-md)",
    "8px": "var(--radius-lg)",
    "10px": "var(--radius-xl)",
    "12px": "var(--radius-2xl)",
    "14px": "var(--radius-3xl)",
    "16px": "var(--radius-4xl)"
}

font_weight_map = {
    "600": "var(--fw-semibold)",
    "700": "var(--fw-bold)",
    "800": "var(--fw-extrabold)"
}

# The new variables to add to style.css :root
new_vars = """
    /* Refactored Variables */
    --video-bg-dark: #0f172a;
    --video-bg-darker: #020617;
    
    --spacing-xs: 4px;
    --spacing-sm: 8px;
    --spacing-md: 12px;
    --spacing-ml: 15px;
    --spacing-lg: 16px;
    --spacing-xl: 20px;
    --spacing-2xl: 24px;
    --spacing-3xl: 30px;
    --spacing-4xl: 40px;

    --radius-sm: 4px;
    --radius-md: 6px;
    --radius-lg: 8px;
    --radius-xl: 10px;
    --radius-2xl: 12px;
    --radius-3xl: 14px;
    --radius-4xl: 16px;

    --fw-semibold: 600;
    --fw-bold: 700;
    --fw-extrabold: 800;
"""

for file in files:
    if not os.path.exists(file):
        continue
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()

    # Add new variables to :root in style.css
    if file == "style.css" and "--spacing-xs:" not in content:
        content = re.sub(r'(:root\s*\{)', r'\1' + new_vars, content)

    # 1. Colors (case-insensitive)
    for color_val, var_name in color_map.items():
        # Replace only if not already part of a variable definition like --bg-primary: #ffffff
        # and ignore case.
        # Use negative lookbehind to avoid replacing within var declarations if possible
        # Actually it's safer to just replace all occurrences of the hex color that are after a colon
        # Let's use a regex that matches the color but not inside a CSS variable definition LHS
        pattern = re.compile(r'(?<!-)' + re.escape(color_val) + r'\b', re.IGNORECASE)
        # Wait, if it replaces the declaration value, e.g. `--bg-primary: var(--bg-primary)` that's bad!
        # So we only replace if it's not immediately preceded by a variable name definition
        def color_replacer(match):
            return var_name
        
        # Let's do line by line to be safe
        lines = content.split('\n')
        for i, line in enumerate(lines):
            if not line.strip().startswith('--'):
                lines[i] = pattern.sub(var_name, line)
        content = '\n'.join(lines)

    # 2. Spacing (margin, padding, gap, top, left, right, bottom)
    # We will match properties like margin, padding, gap, top, bottom, etc.
    lines = content.split('\n')
    for i, line in enumerate(lines):
        if not line.strip().startswith('--'):
            # Replace spaces in values
            # E.g., padding: 15px 30px; -> padding: var(--spacing-ml) var(--spacing-3xl);
            for px_val, var_name in spacing_map.items():
                if px_val in line and ('margin' in line or 'padding' in line or 'gap' in line or 'top' in line or 'bottom' in line or 'left' in line or 'right' in line):
                    # regex to match whole word 15px
                    line = re.sub(r'\b' + px_val + r'\b', var_name, line)
            
            # Replace radius
            for px_val, var_name in radius_map.items():
                if px_val in line and 'radius' in line:
                    line = re.sub(r'\b' + px_val + r'\b', var_name, line)
            
            # Replace font-weight
            for w_val, var_name in font_weight_map.items():
                if w_val in line and 'font-weight' in line:
                    line = re.sub(r'\b' + w_val + r'\b', var_name, line)

            lines[i] = line
    content = '\n'.join(lines)

    with open(file, 'w', encoding='utf-8') as f:
        f.write(content)
    
print("CSS Refactored.")
