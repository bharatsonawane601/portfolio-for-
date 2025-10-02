// Script to update all case study files
const fs = require('fs');
const path = require('path');

const caseStudiesDir = path.join(__dirname, 'case-studies');
const files = fs.readdirSync(caseStudiesDir).filter(file => file.endsWith('.html'));

files.forEach(file => {
  const filePath = path.join(caseStudiesDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Replace rushikesh misal with Rushikesh Misal
  content = content.replace(/rushikesh misal/gi, 'Rushikesh Misal');
  
  // Replace rushikesh with Rushikesh
  content = content.replace(/\brushikesh\b/gi, 'Rushikesh');
  
  // Write the updated content back to the file
  fs.writeFileSync(filePath, content);
  console.log(`Updated ${file}`);
});

console.log('All case study files updated successfully!');