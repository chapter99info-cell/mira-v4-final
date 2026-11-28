// smoke-test.mjs - Verify build output and no exposed admin code
import { readFileSync, existsSync, readdirSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distIndex = join(__dirname, 'dist', 'index.html');
const distDir = join(__dirname, 'dist', 'assets');

let exitCode = 0;

// Check dist exists
if (!existsSync(distIndex)) {
  console.error('❌ FAIL: dist/index.html not found');
  exitCode = 1;
} else {
  console.log('✅ PASS: dist/index.html exists');
}

// Check no admin PIN code in bundle
try {
  const files = readdirSync(distDir);
  const jsFiles = files.filter(f => f.endsWith('.js'));
  
  let foundAdminCode = false;
  for (const file of jsFiles) {
    const content = readFileSync(join(distDir, file), 'utf8');
    // Check for hardcoded PINs or admin routes
    if (content.includes('Secret Access') || 
        content.match(/pin\s*===\s*['"]1111['"]/) ||
        content.match(/pin\s*===\s*['"]9999['"]/)) {
      console.error(`❌ FAIL: Admin code found in ${file}`);
      foundAdminCode = true;
      exitCode = 1;
    }
  }
  
  if (!foundAdminCode) {
    console.log('✅ PASS: No admin code in bundle');
  }
} catch (err) {
  console.error('❌ FAIL: Could not verify bundle contents:', err.message);
  exitCode = 1;
}

// Check brandConfig booking URL exists
try {
  const jsFiles = readdirSync(distDir).filter(f => f.endsWith('.js'));
  let foundFresha = false;
  
  for (const file of jsFiles) {
    const content = readFileSync(join(distDir, file), 'utf8');
    if (content.includes('fresha.com')) {
      foundFresha = true;
      break;
    }
  }
  
  if (foundFresha) {
    console.log('✅ PASS: Fresha booking URL present');
  } else {
    console.error('❌ FAIL: Fresha booking URL not found');
    exitCode = 1;
  }
} catch (err) {
  console.error('❌ FAIL: Could not verify Fresha URL:', err.message);
  exitCode = 1;
}

console.log(exitCode === 0 ? '\n✅ All smoke tests passed' : '\n❌ Some tests failed');
process.exit(exitCode);
