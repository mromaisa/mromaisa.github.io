const safe = u => /^https?:\/\//.test(u || '') ? u : '';
export function merge(repos, cfg = {}) {
  const by = new Map(repos.map(r => [r.name, r]));
  return [...new Set([...by.keys(), ...Object.keys(cfg)])].map(name => {
    const r = by.get(name) || {}, c = cfg[name] || {};
    return { ...c, name, title: c.title || name, featured: !!c.featured,
      description: c.description || c.solution || r.description || '',
      category: c.category || 'Other', tags: c.tags || [r.language].filter(Boolean),
      status: c.status || (r.archived ? 'Archived' : ''),
      repo: safe(c.repo ?? r.html_url), demo: safe(c.demo ?? r.homepage),
      hide: c.hidden || (r.fork && !c.show && !c.featured), pushed: r.pushed_at || '' };
  }).filter(p => !p.hide)
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || b.pushed.localeCompare(a.pushed));
}
