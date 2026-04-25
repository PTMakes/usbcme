#!/usr/bin/env node
import { execSync } from 'child_process'
import { existsSync, rmSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const output = resolve(root, 'usb-resources.zip')

if (existsSync(output)) rmSync(output)

// Zip public/images and .USBResearch from the project root
execSync(
  `zip -r "${output}" public/images .USBResearch`,
  { cwd: root, stdio: 'inherit' }
)

console.log('Generated usb-resources.zip')
