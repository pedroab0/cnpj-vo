#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Resolve the destination directory
const userPath = process.argv[2];
let targetDir;

if (userPath) {
  const resolvedUserPath = path.resolve(process.cwd(), userPath);
  // If the path already ends with 'cnpj', use it. Otherwise, append 'cnpj'
  if (path.basename(resolvedUserPath).toLowerCase() === 'cnpj') {
    targetDir = resolvedUserPath;
  } else {
    targetDir = path.join(resolvedUserPath, 'cnpj');
  }
} else {
  targetDir = path.resolve(process.cwd(), 'src/domain/cnpj');
}

console.log(`\n📦 Copying CNPJ Value Object files to: ${targetDir}\n`);

const sourceDir = path.resolve(__dirname, '../cnpj');

if (!fs.existsSync(sourceDir)) {
  console.error(`Error: Source directory not found at ${sourceDir}`);
  process.exit(1);
}

function copyRecursiveSync(src, dest) {
  const exists = fs.existsSync(src);
  const stats = exists && fs.statSync(src);
  const isDirectory = exists && stats.isDirectory();
  if (isDirectory) {
    fs.mkdirSync(dest, { recursive: true });
    fs.readdirSync(src).forEach(childItemName => {
      copyRecursiveSync(path.join(src, childItemName), path.join(dest, childItemName));
    });
  } else {
    fs.copyFileSync(src, dest);
    const relativeDest = path.relative(targetDir, dest);
    console.log(`  ✓ Created ${relativeDest}`);
  }
}

try {
  copyRecursiveSync(sourceDir, targetDir);

  console.log(`\n🎉 Success! CNPJ Value Object is ready at ${targetDir}\n`);
} catch (error) {
  console.error(`\n❌ Error copying files: ${error.message}\n`);
  process.exit(1);
}
