import fs from 'node:fs';
import path from 'node:path';

const directory = process.argv[2] ?? 'artifacts';
const files = fs.existsSync(directory)
  ? fs.readdirSync(directory).filter((file) => file.endsWith('.json')).sort()
  : [];

if (files.length === 0) {
  console.log('# Ibnulab performance baseline\n\nNo Lighthouse JSON reports were produced.');
  process.exit(1);
}

const metricIds = [
  ['performance', 'Performance', 'score'],
  ['largest-contentful-paint', 'LCP', 'numericValue'],
  ['cumulative-layout-shift', 'CLS', 'numericValue'],
  ['total-blocking-time', 'TBT', 'numericValue'],
  ['first-contentful-paint', 'FCP', 'numericValue'],
  ['speed-index', 'Speed Index', 'numericValue'],
  ['server-response-time', 'Server response', 'numericValue'],
];

const groups = new Map();
const blocked = [];

for (const file of files) {
  const report = JSON.parse(fs.readFileSync(path.join(directory, file), 'utf8'));
  const match = file.match(/^(mobile|desktop)-\d+-(.*)\.json$/);
  if (!match) continue;

  const [, device, slug] = match;
  const audits = report.audits ?? {};
  const challengeEvidence = JSON.stringify([
    audits['document-title'],
    audits['main-document-content'],
  ]);
  if (/just a moment|attention required|verify you are human|checking your browser/i.test(challengeEvidence)) {
    blocked.push({ file, evidence: challengeEvidence.slice(0, 300) });
  }

  const key = `${device}/${slug}`;
  const group = groups.get(key) ?? { device, slug, reports: [] };
  group.reports.push(report);
  groups.set(key, group);
}

const median = (values) => {
  const sorted = values.filter(Number.isFinite).sort((a, b) => a - b);
  if (sorted.length === 0) return null;
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
};
const fmt = (value, kind) => {
  if (value === null) return '—';
  if (kind === 'score') return String(Math.round(value * 100));
  if (kind === 'cls') return value.toFixed(3);
  return `${Math.round(value)} ms`;
};

const rows = [];
for (const group of [...groups.values()].sort((a, b) =>
  a.device.localeCompare(b.device) || a.slug.localeCompare(b.slug))) {
  const values = {};
  for (const [id, , field] of metricIds) {
    values[id] = median(group.reports.map((report) =>
      id === 'performance'
        ? report.categories?.performance?.score
        : report.audits?.[id]?.[field]
    ));
  }
  rows.push({ ...group, values });
}

const pageLabel = (slug) => {
  const value = slug.replace(/^_+|_+$/g, '');
  return value ? `/${value}/` : '/';
};
const lines = [
  '# Ibnulab performance baseline',
  '',
  'Median of up to three Lighthouse lab runs per page and device. Performance score is out of 100; timing metrics are milliseconds except CLS.',
  '',
  '| Device | Page path | Performance | LCP | CLS | TBT | FCP | Speed Index | Server response |',
  '|---|---|---:|---:|---:|---:|---:|---:|---:|',
];

for (const row of rows) {
  const v = row.values;
  lines.push(`| ${row.device} | ${pageLabel(row.slug)} | ${fmt(v.performance, 'score')} | ${fmt(v['largest-contentful-paint'])} | ${fmt(v['cumulative-layout-shift'], 'cls')} | ${fmt(v['total-blocking-time'])} | ${fmt(v['first-contentful-paint'])} | ${fmt(v['speed-index'])} | ${fmt(v['server-response-time'])} |`);
}

lines.push(
  '',
  '## Interpretation',
  '',
  '- These are Lighthouse lab measurements, not real-user Core Web Vitals (CrUX). TBT is a lab proxy for responsiveness; it is not INP.',
  '- Compare runs using the same target, runner class, Lighthouse version, and device profile. Use field data when CrUX data is available.',
  '- Do not optimize from a single score. Inspect the raw reports and identify repeatable bottlenecks first.',
);

if (blocked.length > 0) {
  lines.push('', '## Cloudflare challenge detected', '');
  for (const item of blocked) lines.push(`- ${item.file}: challenge-like content detected in document audits.`);
  lines.push('', 'These results are not a valid site performance baseline. Resolve measurement access without weakening Cloudflare protection.');
}

lines.push('', '## LCP diagnostics', '');
for (const group of groups.values()) {
  const reports = group.reports;
  const phases = reports.flatMap((report) => report.audits?.['lcp-breakdown-insight']?.details?.items ?? []).flatMap((item) => Array.isArray(item.items) ? item.items : [item]).filter((item) => typeof item.phase === 'string' && Number.isFinite(item.duration));
  const names = [...new Set(phases.map((item) => item.phase))];
  const phaseSummary = names.map((name) => { const values = phases.filter((item) => item.phase === name).map((item) => item.duration).sort((a,b) => a-b); const middle = Math.floor(values.length/2); const value = values.length % 2 ? values[middle] : (values[middle-1]+values[middle])/2; return name + ': ' + Math.round(value) + ' ms'; });
  const elements = [...new Set(reports.map((report) => { const item = report.audits?.['largest-contentful-paint-element']?.details?.items?.[0]; return item?.items?.[0]?.node?.nodeLabel ?? item?.node?.nodeLabel ?? item?.node?.snippet ?? null; }).filter(Boolean))];
  const lcp = reports.map((report) => report.audits?.['largest-contentful-paint']?.numericValue).filter(Number.isFinite);
  lines.push('### ' + group.device + ' ' + pageLabel(group.slug));
  lines.push('- LCP sample range: ' + (lcp.length ? Math.min(...lcp) + '–' + Math.max(...lcp) + ' ms' : '—'));
  lines.push('- Phase medians: ' + (phaseSummary.length ? phaseSummary.join('; ') : 'not exposed by this Lighthouse report'));
  lines.push('- Candidate element: ' + (elements.length ? elements.slice(0,3).join(' / ') : 'not exposed by this Lighthouse report'), '');
}
const output = lines.join('\n') + '\n';
console.log(output);
if (blocked.length > 0) process.exitCode = 1;
