import fs from 'fs';
import { execSync } from 'child_process';

try {
  console.log('Running npx vite build...');
  execSync('npx vite build', { stdio: 'inherit' });
  
  if (!fs.existsSync('public')) {
    fs.mkdirSync('public');
  }
  
  fs.copyFileSync('dist/index.html', 'public/demo.html');
  console.log('Successfully built and copied to public/demo.html');
} catch (error) {
  console.error('Error during build:', error);
  process.exit(1);
}
