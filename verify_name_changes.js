// This script will verify that all instances of "rushikesh misal" have been replaced with "RUSHIKESH MISAL"
// It will check both desktop and mobile view elements

const fs = require('fs');
const path = require('path');

// Function to check HTML files for any remaining instances of rushikesh misal
function checkHtmlFile(filePath) {
  console.log(`Checking ${filePath} for any remaining instances...`);
  
  try {
    // Read the file content
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Check if the file contains any instances of rushikesh or misal
    const hasrushikesh = /rushikesh|rushikesh|rushikesh/i.test(content);
    const hasmisal = /misal|misal|misal/i.test(content);
    
    if (hasrushikesh || hasmisal) {
      console.log(`⚠️ WARNING: Found instances of rushikesh or misal in ${filePath}`);
      
      // Find and log the specific instances with context
      const rushikeshRegex = /((?:[\s\S]{0,30})(rushikesh|rushikesh|rushikesh)([\s\S]{0,30}))/gi;
      const misalRegex = /((?:[\s\S]{0,30})(misal|misal|misal)([\s\S]{0,30}))/gi;
      
      let rushikeshMatch;
      let rushikeshMatches = [];
      while ((rushikeshMatch = rushikeshRegex.exec(content)) !== null) {
        rushikeshMatches.push(rushikeshMatch[0]);
      }
      
      let misalMatch;
      let misalMatches = [];
      while ((misalMatch = misalRegex.exec(content)) !== null) {
        misalMatches.push(misalMatch[0]);
      }
      
      if (rushikeshMatches) {
        console.log(`  rushikesh instances: ${rushikeshMatches.length}`);
        rushikeshMatches.slice(0, 5).forEach(match => {
          console.log(`    - ${match.trim()}`);
        });
        if (rushikeshMatches.length > 5) {
          console.log(`    ... and ${rushikeshMatches.length - 5} more`);
        }
      }
      
      if (misalMatches) {
        console.log(`  misal instances: ${misalMatches.length}`);
        misalMatches.slice(0, 5).forEach(match => {
          console.log(`    - ${match.trim()}`);
        });
        if (misalMatches.length > 5) {
          console.log(`    ... and ${misalMatches.length - 5} more`);
        }
      }
      
      return false;
    } else {
      console.log(`✅ No instances of rushikesh or misal found in ${filePath}`);
      return true;
    }
  } catch (error) {
    console.error(`Error checking ${filePath}:`, error);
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
let cleanCount = 0;
let problemCount = 0;

allFiles.forEach(file => {
  if (fs.existsSync(file)) {
    const isClean = checkHtmlFile(file);
    if (isClean) cleanCount++;
    else problemCount++;
  } else {
    console.log(`File not found: ${file}`);
  }
});

console.log('\n=== VERIFICATION SUMMARY ===');
console.log(`Total files checked: ${cleanCount + problemCount}`);
console.log(`Files with no rushikesh/misal references: ${cleanCount}`);
console.log(`Files with remaining rushikesh/misal references: ${problemCount}`);

if (problemCount === 0) {
  console.log('\n✅ SUCCESS: All files have been updated successfully!');
} else {
  console.log('\n⚠️ WARNING: Some files still contain references to rushikesh or misal.');
  console.log('Please review the output above and fix the remaining instances.');
}