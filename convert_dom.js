const fs = require('fs');

let content = fs.readFileSync('ui.js', 'utf8');

// Insert el helper at the top
const elHelper = `
function el(tag, props, ...children) {
    const e = document.createElement(tag);
    if (props) {
        for (const k in props) {
            if (k === 'className') e.className = props[k];
            else if (k === 'id') e.id = props[k];
            else if (k === 'style') e.style.cssText = props[k];
            else if (k === 'innerHTML') e.innerHTML = props[k];
            else if (k === 'textContent') e.textContent = props[k];
            else e.setAttribute(k, props[k]);
        }
    }
    for (const child of children) {
        if (typeof child === 'string') e.appendChild(document.createTextNode(child));
        else if (child) e.appendChild(child);
    }
    return e;
}
`;

content = content.replace('export function setLanguage', elHelper + '\nexport function setLanguage');

fs.writeFileSync('ui.js', content);
console.log('Added el() helper to ui.js');
