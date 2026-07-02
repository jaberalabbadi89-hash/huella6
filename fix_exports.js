const fs = require('fs');

let scriptContent = fs.readFileSync('script.js', 'utf8');

const funcsToExport = [
    'updateDialogCardData', 'initDragAndDropData', 'initVideoPlayerState', 
    'initHotspotsInteraction', 'initDragWords', 'initQuizSet', 'stopVideoPlayback'
];

funcsToExport.forEach(func => {
    // We only want to replace the definition, not usages.
    const regex = new RegExp('^(?:async )?function\\\\s+' + func + '\\\\b', 'm');
    // Wait, regex in node strings doesn't need 4 slashes unless it's a string passed to eval.
    const regex2 = new RegExp('^(async )?function\\\\s+' + func + '\\\\b', 'gm');
    scriptContent = scriptContent.replace(new RegExp('^function ' + func + '\\b', 'm'), 'export function ' + func);
});

fs.writeFileSync('script.js', scriptContent, 'utf8');
console.log("Exports added to script.js");
