// This script will fix the specific remaining instances of rushikesh/misal in index.html and brief.html

const fs = require('fs');
const path = require('path');

// Function to fix specific remaining instances
function fixSpecificInstances(filePath) {
  console.log(`Fixing specific instances in ${filePath}...`);
  
  try {
    // Read the file content
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Fix specific instances in JavaScript code
    if (filePath.endsWith('index.html')) {
      // Replace in JavaScript code that checks URLs
      content = content.replace(/rushikeshmisal\.com\/case-studies\//g, 'rushikeshmisal.com/case-studies/');
    }
    
    // Fix specific instances in brief.html
    if (filePath.endsWith('brief.html')) {
      // Replace any remaining rushikeshMISAL references
      content = content.replace(/rushikeshMISAL/g, 'RUSHIKESHMISAL');
    }
    
    // Write the modified content back to the file
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${filePath} with specific fixes`);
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
    const updated = fixSpecificInstances(file);
    if (updated) updatedCount++;
  } else {
    console.log(`File not found: ${file}`);
  }
});

console.log(`Completed fixing ${updatedCount} files with specific instances.`);