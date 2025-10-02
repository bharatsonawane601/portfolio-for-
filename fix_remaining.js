// This script will fix the remaining instances of rushikesh/misal in index.html and brief.html

const fs = require('fs');
const path = require('path');

// Function to fix specific remaining instances
function fixRemainingInstances(filePath) {
  console.log(`Fixing remaining instances in ${filePath}...`);
  
  try {
    // Read the file content
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Fix specific instances that were missed
    content = content.replace(/rushimisal\.com/gi, 'rushikeshmisal.com');
    content = content.replace(/rushikeshmisal\.com/gi, 'rushikeshmisal.com');
    content = content.replace(/HELLO@rushikeshMISAL\.COM/gi, 'rishikeshmisal19@gmail.com');
    
    // Write the modified content back to the file
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${filePath} with remaining fixes`);
    return true;
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error);
    return false;
  }
}

// Files to fix
const filesToFix = [
  path.join(__dirname, 'index.html'),
  path.join(__dirname, 'brief.html')
];

let updatedCount = 0;

filesToFix.forEach(file => {
  if (fs.existsSync(file)) {
    const updated = fixRemainingInstances(file);
    if (updated) updatedCount++;
  } else {
    console.log(`File not found: ${file}`);
  }
});

console.log(`Completed fixing ${updatedCount} files with remaining instances.`);