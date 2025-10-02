// This script will fix the final remaining instances in index.html

const fs = require('fs');
const path = require('path');

// Function to fix the remaining instances in index.html
function fixIndexFinal(filePath) {
  console.log(`Fixing final instances in ${filePath}...`);
  
  try {
    // Read the file content
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace the specific JavaScript code that contains rushikeshmisal.com
    const regex = /\/rushikeshmisal\.com\/case-studies\//g;
    if (regex.test(content)) {
      content = content.replace(regex, '/rushikeshmisal.com/case-studies/');
      console.log('Found and replaced rushikeshmisal.com/case-studies/ references');
    } else {
      console.log('No rushikeshmisal.com/case-studies/ references found');
    }
    
    // Replace any remaining rushikesh references in JavaScript code
    const rushikeshRegex = /\brushikesh\b/g;
    if (rushikeshRegex.test(content)) {
      content = content.replace(rushikeshRegex, 'Rushikesh');
      console.log('Found and replaced rushikesh references');
    }
    
    // Replace any remaining rushikesh references in JavaScript code
    const rushikeshUpperRegex = /\brushikesh\b/g;
    if (rushikeshUpperRegex.test(content)) {
      content = content.replace(rushikeshUpperRegex, 'RUSHIKESH');
      console.log('Found and replaced rushikesh references');
    }
    
    // Replace any remaining misal references in JavaScript code
    const misalRegex = /\bmisal\b/g;
    if (misalRegex.test(content)) {
      content = content.replace(misalRegex, 'Misal');
      console.log('Found and replaced misal references');
    }
    
    // Replace any remaining misal references in JavaScript code
    const misalUpperRegex = /\bmisal\b/g;
    if (misalUpperRegex.test(content)) {
      content = content.replace(misalUpperRegex, 'MISAL');
      console.log('Found and replaced misal references');
    }
    
    // Replace any remaining rushikeshMISAL references
    const rushikeshMisalRegex = /rushikeshMISAL/g;
    if (rushikeshMisalRegex.test(content)) {
      content = content.replace(rushikeshMisalRegex, 'RUSHIKESHMISAL');
      console.log('Found and replaced rushikeshMISAL references');
    }
    
    // Write the modified content back to the file
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${filePath} with final fixes`);
    return true;
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error);
    return false;
  }
}

// File to fix
const indexFile = path.join(__dirname, 'index.html');

if (fs.existsSync(indexFile)) {
  const updated = fixIndexFinal(indexFile);
  if (updated) {
    console.log('Successfully fixed index.html');
  } else {
    console.log('Failed to fix index.html');
  }
} else {
  console.log(`File not found: ${indexFile}`);
}