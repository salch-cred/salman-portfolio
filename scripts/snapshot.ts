import { writeFileSync } from 'node:fs';
import { fetchGitHub, HERMES, LOGIN, PLUGINS } from '../lib/github-fetch.ts';
import previous from '../data/profile.json' with { type: 'json' };

// Count GitHub attributions separately from the filtered public ledger.
async function refreshProfile() {
  const now = new Date();
  const repos = [HERMES, ...PLUGINS];
  const counts = repos.map(() => 0);
  let merged = 0;
  for (let year = 2026; year <= now.getUTCFullYear(); year++) {
    const end = year === now.getUTCFullYear() ? now.toISOString() : `${year}-12-31T23:59:59Z`;
    const query = `query {
      user(login:"${LOGIN}"){ contributionsCollection(from:"${year}-01-01T00:00:00Z", to:"${end}"){
        commitContributionsByRepository(maxRepositories:100){repository{nameWithOwner} contributions{totalCount}}
      }}
      search(type:ISSUE, first:1, query:"is:pr is:merged author:${LOGIN} ${repos.map(r => `repo:${r}`).join(' ')}"){issueCount}
    }`;
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST', headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
    });
    if (!res.ok) throw new Error(`GitHub ${res.status}`);
    const result = await res.json();
    if (result.errors) throw new Error('Incomplete profile query');
    merged = result.data.search.issueCount;
    for (const row of result.data.user.contributionsCollection.commitContributionsByRepository) {
      const i = repos.indexOf(row.repository.nameWithOwner);
      if (i >= 0) counts[i] += row.contributions.totalCount;
    }
  }
  const [agent, official, labs] = counts;
  const totals = { agent, official, labs, merged };
  const keys = Object.keys(totals) as (keyof typeof totals)[];
  if (keys.some(k => !Number.isInteger(totals[k]) || totals[k] < previous[k])) throw new Error('Partial profile totals');
  if (keys.every(k => totals[k] === previous[k])) return;
  const asOf = now.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  writeFileSync('data/profile.json', JSON.stringify({ asOf, ...totals }) + '\n');
}
await refreshProfile().catch(err => console.warn('Keeping previous profile:', err.message));

const data = await fetchGitHub(process.env.GITHUB_TOKEN!);
writeFileSync('data/snapshot.json', JSON.stringify(data));
console.log(
  data.totals,
  data.years.map((y) => `${y.label}:${y.total}`).join(' '),
  data.rank,
);
