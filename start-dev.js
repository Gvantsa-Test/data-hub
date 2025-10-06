#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

// Start data processor service
const dataProcessor = spawn('node', ['--loader', 'ts-node/esm', 'src/main.ts'], {
  cwd: path.join(__dirname, 'apps/data-processor'),
  stdio: 'inherit',
  env: { ...process.env, NODE_ENV: 'development' }
});

dataProcessor.on('error', (err) => {
  console.error('Failed to start data processor:', err);
});

// Start logging service
const loggingService = spawn('node', ['--loader', 'ts-node/esm', 'src/main.ts'], {
  cwd: path.join(__dirname, 'apps/logging-service'),
  stdio: 'inherit',
  env: { ...process.env, NODE_ENV: 'development' }
});

loggingService.on('error', (err) => {
  console.error('Failed to start logging service:', err);
});

process.on('SIGINT', () => {
  dataProcessor.kill();
  loggingService.kill();
  process.exit();
});

