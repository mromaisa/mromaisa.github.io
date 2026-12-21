import { writeFileSync } from 'node:fs';
const keys = 'name description language fork archived html_url homepage topics pushed_at'.split(' ');
const token = process.env.GITHUB_TOKEN;
try {
  const all = [];
  for (let page = 1; ; page++) {
    const res = await fetch(`https://api.github.com/users/mromaisa/repos?per_page=100&page=${page}`,
      { headers: token ? { Authorization: `Bearer ${token}` } : {} });
    if (!res.ok) throw new Error(`GitHub returned ${res.status}`);
    const batch = await res.json();
    all.push(...batch.map(r => Object.fromEntries(keys.map(k => [k, r[k]]))));
    if (batch.length < 100) break;
  }
  if (!all.length) throw new Error('empty response');
  writeFileSync('src/data/repos.json', JSON.stringify(all, null, 1));
} catch (e) { console.warn('Sync failed, keeping last data:', e.message); }
