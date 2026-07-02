/**
 * Main Entry Point for AHC Interactive Prototype
 * This file acts as the mastermind orchestrating the module loading.
 */



// Import modules to execute their top-level definitions and attach methods to window
import './ui.js';
import './script.js';
import './events.js';

// Custom Interactions (Legacy global script, but can be imported if refactored, otherwise it will run normally)
import './custom-interactions.js';

console.log("AHC Interactive Modules Loaded Successfully via main.js");
