// This script will find and replace ALL instances of "rushikesh misal" with "RUSHIKESH MISAL"
// including in HTML comments, URLs, and any other text

const fs = require('fs');
const path = require('path');

// Function to process HTML files with focus on ALL text
function processHtmlFile(filePath) {
  console.log(`Processing ${filePath} for ALL references...`);
  
  try {
    // Read the file content
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Check if the file contains any instances of rushikesh or misal
    const hasrushikesh = /rushikesh|rushikesh|rushikesh/i.test(content);
    const hasmisal = /misal|misal|misal/i.test(content);
    
    if (!hasrushikesh && !hasmisal) {
      console.log(`No instances of rushikesh or misal found in ${filePath}`);
      return false;
    }
    
    // Replace in HTML comments
    content = content.replace(/<!-- Mirrored from rushikeshmisal\.com/gi, 
      '<!-- Mirrored from rushikeshmisal.com');
    
    // Replace in URLs
    content = content.replace(/https?:\/\/rushikeshmisal\.com/gi, 
      'https://rushikeshmisal.com');
    content = content.replace(/content="https?:\/\/rushikeshmisal\.com/gi, 
      'content="https://rushikeshmisal.com');
    
    // Replace in LinkedIn URLs
    content = content.replace(/LINKEDIN\.COM\/IN\/rushikeshmisal/gi, 
      'LINKEDIN.COM/IN/RUSHIKESHMISAL');
    content = content.replace(/linkedin\.com\/in\/rushikeshmisal/gi, 
      'linkedin.com/in/rushikeshmisal');
    
    // Replace any remaining instances
    content = content.replace(/rushikesh misal/gi, 'Rushikesh Misal');
    content = content.replace(/rushikesh misal/gi, 'RUSHIKESH MISAL');
    content = content.replace(/\brushikesh\b/gi, 'Rushikesh');
    content = content.replace(/\brushikesh\b/gi, 'RUSHIKESH');
    content = content.replace(/\bmisal\b/gi, 'Misal');
    content = content.replace(/\bmisal\b/gi, 'MISAL');
    
    // Write the modified content back to the file
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${filePath} for ALL references`);
    return true;
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error);
    return false;
  }
}

// Process main HTML files
const mainFiles = [
  path.join(__dirname, 'index.html'),
  path.join(__dirname, 'brief.html')
];

// Process case study files
const caseStudiesDir = path.join(__dirname, 'case-studies');
let caseStudyFiles = [];

try {
  if (fs.existsSync(caseStudiesDir)) {
    caseStudyFiles = fs.readdirSync(caseStudiesDir)
      .filter(file => file.endsWith('.html'))
      .map(file => path.join(caseStudiesDir, file));
  }
} catch (error) {
  console.error('Error reading case-studies directory:', error);
}

// Process all files
const allFiles = [...mainFiles, ...caseStudyFiles];
let updatedCount = 0;

allFiles.forEach(file => {
  if (fs.existsSync(file)) {
    const updated = processHtmlFile(file);
    if (updated) updatedCount++;
  } else {
    console.log(`File not found: ${file}`);
  }
});

console.log(`Completed processing ${updatedCount} files for ALL references.`);