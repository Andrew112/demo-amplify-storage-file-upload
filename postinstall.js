#!/usr/bin/env node

// Patch for generator-function and async-function modules
// These modules have a bug where they try to load .mjs files as CommonJS
// This script replaces the problematic require.mjs files with working .js versions

const fs = require('fs');
const path = require('path');

const packages = ['generator-function', 'async-function'];

packages.forEach(pkg => {
  const requireMjsPath = path.join(__dirname, 'node_modules', pkg, 'require.mjs');
  const indexJsPath = path.join(__dirname, 'node_modules', pkg, 'index.js');
  
  if (fs.existsSync(requireMjsPath) && fs.existsSync(indexJsPath)) {
    console.log(`Patching ${pkg}/require.mjs...`);
    fs.copyFileSync(indexJsPath, requireMjsPath);
  }
});

console.log('Postinstall patches applied successfully.');
