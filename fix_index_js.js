// This script will fix the remaining instances in index.html JavaScript code

const fs = require('fs');
const path = require('path');

// Function to fix the remaining instances in index.html
function fixIndexJS(filePath) {
  console.log(`Fixing JavaScript code in ${filePath}...`);
  
  try {
    // Read the file content
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Find the JavaScript section that contains the problematic code
    const jsRegex = /(\/rushikeshmisal\.com\/case-studies\/)/g;
    
    // Count matches before replacement
    const matches = content.match(jsRegex);
    if (matches) {
      console.log(`Found ${matches.length} instances of rushikeshmisal.com/case-studies/`);
    } else {
      console.log('No direct matches found for rushikeshmisal.com/case-studies/');
    }
    
    // Try a more aggressive approach - replace all occurrences of rushikeshmisal
    content = content.replace(/rushikeshmisal/gi, 'rushikeshmisal');
    console.log('Replaced all occurrences of rushikeshmisal with rushikeshmisal');
    
    // Write the modified content back to the file
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${filePath} with JavaScript fixes`);
    return true;
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error);
    return false;
  }
}

// File to fix
const indexFile = path.join(__dirname, 'index.html');

if (fs.existsSync(indexFile)) {
  const updated = fixIndexJS(indexFile);
  if (updated) {
    console.log('Successfully fixed index.html JavaScript code');
  } else {
    console.log('Failed to fix index.html JavaScript code');
  }
} else {
  console.log(`File not found: ${indexFile}`);
}