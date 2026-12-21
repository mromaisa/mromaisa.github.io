import fs from 'node:fs';
import yaml from 'js-yaml';
import { merge } from '../../scripts/merge.mjs';
const read = f => fs.readFileSync(f, 'utf8');
export const projects = merge(JSON.parse(read('src/data/repos.json')), yaml.load(read('projects.yaml')));
