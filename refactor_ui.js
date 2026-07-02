const fs = require('fs');

const scriptContent = fs.readFileSync('script.js', 'utf8');

function extractFunction(content, funcName) {
    const regex = new RegExp(`^(?:async )?function\\s+${funcName}\\s*\\([^\\)]*\\)\\s*\\{`, 'm');
    const match = content.match(regex);
    if (!match) return null;
    
    const startIndex = match.index;
    let openBraces = 0;
    let i = startIndex;
    let started = false;
    
    while (i < content.length) {
        if (content[i] === '{') {
            openBraces++;
            started = true;
        } else if (content[i] === '}') {
            openBraces--;
        }
        
        i++;
        if (started && openBraces === 0) {
            break;
        }
    }
    
    return {
        code: content.substring(startIndex, i),
        start: startIndex,
        end: i
    };
}

const uiFunctions = ['setLanguage', 'renderBacklogTable', 'viewFicha', 'closeModal', 'toggleAccordion'];
let newScriptContent = scriptContent;
let uiJsContent = "";

const extracted = [];
uiFunctions.forEach(func => {
    const data = extractFunction(newScriptContent, func);
    if (data) {
        extracted.push({ func, ...data });
        // Blank out the function in the new script content by replacing it with spaces to keep indices consistent during extraction
        const blank = ' '.repeat(data.code.length);
        newScriptContent = newScriptContent.substring(0, data.start) + blank + newScriptContent.substring(data.end);
        
        // Add export to uiJsContent
        uiJsContent += `export ${data.code}\n\n`;
    }
});

// Also extract DOMContentLoaded listener
const domLoadedRegex = /document\.addEventListener\('DOMContentLoaded',\s*\(\)\s*=>\s*\{/;
const domMatch = newScriptContent.match(domLoadedRegex);
if (domMatch) {
    const startIndex = domMatch.index;
    let openBraces = 0;
    let i = startIndex;
    let started = false;
    while (i < newScriptContent.length) {
        if (newScriptContent[i] === '{') { openBraces++; started = true; }
        else if (newScriptContent[i] === '}') { openBraces--; }
        i++;
        if (started && openBraces === 0) {
            // Need to include the closing ');'
            if (newScriptContent[i] === ')') i++;
            if (newScriptContent[i] === ';') i++;
            break;
        }
    }
    const code = newScriptContent.substring(startIndex, i);
    uiJsContent += `${code}\n\n`;
    const blank = ' '.repeat(code.length);
    newScriptContent = newScriptContent.substring(0, startIndex) + blank + newScriptContent.substring(i);
}

// Clean up blank spaces in newScriptContent
newScriptContent = newScriptContent.replace(/ {20,}/g, '\n'); // crude cleanup

// Add Window exposures to UI.js
uiJsContent += `
// Expose UI functions to window for inline HTML onclick handlers
window.setLanguage = setLanguage;
window.viewFicha = viewFicha;
window.closeModal = closeModal;
window.toggleAccordion = toggleAccordion;
`;

// Add Window exposures to script.js
const scriptExposures = `
// Expose Activity functions to window for inline HTML onclick handlers
window.toggleCardFlip = toggleCardFlip;
window.changeCard = changeCard;
window.checkDragAndDropAnswers = checkDragAndDropAnswers;
window.resetDragAndDrop = resetDragAndDrop;
window.toggleVideoPlayback = toggleVideoPlayback;
window.triggerVideoStop = triggerVideoStop;
window.submitVideoAnswer = submitVideoAnswer;
window.toggleHotspotTooltip = toggleHotspotTooltip;
window.answerTrueFalse = answerTrueFalse;
window.resetTrueFalse = resetTrueFalse;
window.findEnergy = findEnergy;
window.resetFind = resetFind;
window.checkDragWords = checkDragWords;
window.resetDragWords = resetDragWords;
window.answerQuiz = answerQuiz;
window.renderQuizResult = renderQuizResult;
`;

// Export the required functions from script.js
const funcsToExport = ['updateDialogCardData', 'initDragAndDropData', 'initVideoPlayerState', 'initHotspotsInteraction', 'initDragWords', 'initQuizSet', 'stopVideoPlayback'];
funcsToExport.forEach(func => {
    const regex = new RegExp('^(?:async )?function\\s+' + func + '\\b', 'm');
    newScriptContent = newScriptContent.replace(regex, 'export function ' + func);
});

newScriptContent += scriptExposures;

// Setup Imports
const uiImports = `import { updateDialogCardData, initDragAndDropData, initVideoPlayerState, initHotspotsInteraction, initDragWords, initQuizSet, stopVideoPlayback } from './script.js';\n\n`;
uiJsContent = uiImports + uiJsContent;

const scriptImports = `import { setLanguage, renderBacklogTable, viewFicha, closeModal, toggleAccordion } from './ui.js';\n\n`;
newScriptContent = scriptImports + newScriptContent;

fs.writeFileSync('ui.js', uiJsContent, 'utf8');
fs.writeFileSync('script.js', newScriptContent, 'utf8');

// Update index.html
let html = fs.readFileSync('index.html', 'utf8');
html = html.replace('<script src="script.js"></script>', '<script type="module" src="script.js"></script>\n    <script type="module" src="ui.js"></script>');
fs.writeFileSync('index.html', html, 'utf8');

console.log("Refactoring complete.");
