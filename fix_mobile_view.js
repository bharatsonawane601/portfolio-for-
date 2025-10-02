// This script will find and replace all instances of "rushikesh misal" with "RUSHIKESH MISAL"
// specifically targeting SVG elements and mobile view components

const fs = require('fs');
const path = require('path');

// Function to process HTML files with focus on SVG and mobile elements
function processHtmlFile(filePath) {
  console.log(`Processing ${filePath} for mobile view fixes...`);
  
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
    
    // Replace in SVG text elements (more comprehensive pattern)
    content = content.replace(/(<svg[\s\S]*?<text[^>]*>[\s\S]*?)rushikesh([\s\S]*?<\/text>[\s\S]*?<\/svg>)/gi, 
      (match, p1, p2) => p1 + 'RUSHIKESH' + p2);
    content = content.replace(/(<svg[\s\S]*?<text[^>]*>[\s\S]*?)misal([\s\S]*?<\/text>[\s\S]*?<\/svg>)/gi, 
      (match, p1, p2) => p1 + 'MISAL' + p2);
    
    // Replace in SVG tspan elements (more comprehensive pattern)
    content = content.replace(/(<svg[\s\S]*?<tspan[^>]*>[\s\S]*?)rushikesh([\s\S]*?<\/tspan>[\s\S]*?<\/svg>)/gi, 
      (match, p1, p2) => p1 + 'RUSHIKESH' + p2);
    content = content.replace(/(<svg[\s\S]*?<tspan[^>]*>[\s\S]*?)misal([\s\S]*?<\/tspan>[\s\S]*?<\/svg>)/gi, 
      (match, p1, p2) => p1 + 'MISAL' + p2);
    
    // Replace in any data attributes that might be used for mobile views
    content = content.replace(/data-[^=]*="[^"]*rushikesh[^"]*"/gi, 
      match => match.replace(/rushikesh/gi, 'RUSHIKESH'));
    content = content.replace(/data-[^=]*="[^"]*misal[^"]*"/gi, 
      match => match.replace(/misal/gi, 'MISAL'));
    
    // Replace in CSS classes or IDs that might be used for mobile styling
    content = content.replace(/class="[^"]*rushikesh[^"]*"/gi, 
      match => match.replace(/rushikesh/gi, 'RUSHIKESH'));
    content = content.replace(/class="[^"]*misal[^"]*"/gi, 
      match => match.replace(/misal/gi, 'MISAL'));
    content = content.replace(/id="[^"]*rushikesh[^"]*"/gi, 
      match => match.replace(/rushikesh/gi, 'RUSHIKESH'));
    content = content.replace(/id="[^"]*misal[^"]*"/gi, 
      match => match.replace(/misal/gi, 'MISAL'));
    
    // Replace in any media query related content
    content = content.replace(/(@media[^{]*{[\s\S]*?)rushikesh([\s\S]*?})/gi, 
      (match, p1, p2) => p1 + 'RUSHIKESH' + p2);
    content = content.replace(/(@media[^{]*{[\s\S]*?)misal([\s\S]*?})/gi, 
      (match, p1, p2) => p1 + 'MISAL' + p2);
    
    // Replace in any inline styles
    content = content.replace(/style="[^"]*rushikesh[^"]*"/gi, 
      match => match.replace(/rushikesh/gi, 'RUSHIKESH'));
    content = content.replace(/style="[^"]*misal[^"]*"/gi, 
      match => match.replace(/misal/gi, 'MISAL'));
    
    // Write the modified content back to the file
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${filePath} for mobile view`);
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

console.log(`Completed processing ${updatedCount} files for mobile view fixes.`);