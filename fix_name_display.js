// This script will find and replace all instances of "rushikesh misal" with "RUSHIKESH MISAL"
// including text in SVG elements and other hard-coded content

const fs = require('fs');
const path = require('path');

// Function to process HTML files
function processHtmlFile(filePath) {
  console.log(`Processing ${filePath}...`);
  
  try {
    // Read the file content
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Check if the file contains any instances of rushikesh or misal
    const hasrushikesh = /rushikesh|rushikesh/i.test(content);
    const hasmisal = /misal|misal/i.test(content);
    
    if (!hasrushikesh && !hasmisal) {
      console.log(`No instances of rushikesh or misal found in ${filePath}`);
      return false;
    }
    
    // Replace in SVG text elements
    content = content.replace(/<text[^>]*>[\s\S]*?rushikesh[\s\S]*?misal[\s\S]*?<\/text>/gi, 
      match => match.replace(/rushikesh/gi, 'RUSHIKESH').replace(/misal/gi, 'MISAL'));
    
    // Replace in SVG tspan elements
    content = content.replace(/<tspan[^>]*>[\s\S]*?rushikesh[\s\S]*?<\/tspan>/gi, 
      match => match.replace(/rushikesh/gi, 'RUSHIKESH'));
    content = content.replace(/<tspan[^>]*>[\s\S]*?misal[\s\S]*?<\/tspan>/gi, 
      match => match.replace(/misal/gi, 'MISAL'));
    
    // Replace in regular HTML elements
    content = content.replace(/rushikesh misal/gi, 'RUSHIKESH MISAL');
    content = content.replace(/\brushikesh\b/gi, 'RUSHIKESH');
    content = content.replace(/\bmisal\b/gi, 'MISAL');
    
    // Write the modified content back to the file
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${filePath}`);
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

console.log(`Completed processing ${updatedCount} files.`);