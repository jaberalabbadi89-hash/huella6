const fs = require('fs');
let content = fs.readFileSync('script.js', 'utf8');
content = content.replace("l\\\\'avaluació", "l\\'avaluació");
fs.writeFileSync('script.js', content);
console.log('Fixed syntax error in script.js');
