const fs = require('fs');

let content = fs.readFileSync('refactor_ui.js', 'utf8');

const exportsPatch = `
// Export the required functions from script.js
const funcsToExport = ['updateDialogCardData', 'initDragAndDropData', 'initVideoPlayerState', 'initHotspotsInteraction', 'initDragWords', 'initQuizSet', 'stopVideoPlayback'];
funcsToExport.forEach(func => {
    const regex = new RegExp('^(?:async )?function\\\\s+' + func + '\\\\b', 'm');
    newScriptContent = newScriptContent.replace(regex, 'export function ' + func);
});
`;

content = content.replace('newScriptContent += scriptExposures;', exportsPatch + '\nnewScriptContent += scriptExposures;');
fs.writeFileSync('refactor_ui.js', content, 'utf8');
