const DEFAULT_USERNAME = 'jyotibrahmanandy';
const CACHE_TTL_MS = 3 * 60 * 1000;
const cache = new Map();

function buildHeaders(token) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'jbn-portfolio-app'
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

function parseContributionCount(tooltipText) {
  if (!tooltipText || /^No contributions/i.test(tooltipText)) return 0;
  const match = tooltipText.match(/^(\d+)\s+contribution/i);
  return match ? Number(match[1]) : 0;
}

function computeStreaks(days) {
  if (!days.length) return { current: 0, longest: 0 };

  let longest = 0;
  let run = 0;
  for (const day of days) {
    if (day.count > 0) {
      run += 1;
      if (run > longest) longest = run;
    } else {
      run = 0;
    }
  }

  // Current streak ends today or yesterday if today has 0
  let idx = days.length - 1;
  if (idx >= 0 && days[idx].count === 0) {
    idx -= 1;
  }

  let current = 0;
  while (idx >= 0 && days[idx].count > 0) {
    current += 1;
    idx -= 1;
  }

  return { current, longest };
}

function buildWeeklyActivity(days, weeksCount = 12) {
  if (!days.length) return Array(weeksCount).fill(0);
  const tail = days.slice(-weeksCount * 7);
  const weeks = [];
  for (let i = 0; i < tail.length; i += 7) {
    const slice = tail.slice(i, i + 7);
    weeks.push(slice.reduce((sum, d) => sum + d.count, 0));
  }
  return weeks;
}

function parseContributionsHtml(html) {
  const totalMatch = html.match(/(\d[\d,]*)\s+contributions?\s+in\s+the\s+last\s+year/i);
  const parsedTotal = totalMatch ? Number(totalMatch[1].replace(/,/g, '')) : 0;

  const tooltipsById = new Map();
  const tooltipRegex = /<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]+)<\/tool-tip>/gi;
  let tipMatch;
  while ((tipMatch = tooltipRegex.exec(html)) !== null) {
    tooltipsById.set(tipMatch[1], tipMatch[2].trim());
  }

  const days = [];
  const cellRegex = /<td[^>]*class="ContributionCalendar-day"[^>]*>/gi;
  let cellMatch;
  while ((cellMatch = cellRegex.exec(html)) !== null) {
    const tag = cellMatch[0];
    const dateMatch = tag.match(/data-date="([^"]+)"/);
    const levelMatch = tag.match(/data-level="(\d+)"/);
    const idMatch = tag.match(/id="([^"]+)"/);
    if (!dateMatch || !levelMatch) continue;

    const date = dateMatch[1];
    const level = Number(levelMatch[1]);
    const label = (idMatch && tooltipsById.get(idMatch[1])) || `${date}`;
    const count = parseContributionCount(label);

    days.push({ date, level, count, label });
  }

  days.sort((a, b) => a.date.localeCompare(b.date));
  const sumCounts = days.reduce((sum, d) => sum + d.count, 0);
  const totalContributions = sumCounts || parsedTotal;
  const streaks = computeStreaks(days);
  const activity = buildWeeklyActivity(days, 12);

  return {
    totalContributions,
    streaks,
    days,
    activity
  };
}

function computeTopLanguages(repos) {
  const ownRepos = repos.filter((r) => !r.fork && r.language);
  const source = ownRepos.length ? ownRepos : repos.filter((r) => r.language);

  const counts = new Map();
  for (const repo of source) {
    counts.set(repo.language, (counts.get(repo.language) || 0) + 1);
  }

  const entries = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  const topThree = entries.slice(0, 3);
  const totalCount = topThree.reduce((sum, [, val]) => sum + val, 0) || 1;
  const palette = ['#6B4EFF', '#FFD23F', '#FF6A3D'];

  return topThree.map(([name, val], idx) => ({
    name,
    percent: Math.round((val / totalCount) * 100),
    color: palette[idx]
  }));
}

function pickFeaturedRepo(repos, username) {
  const candidates = repos
    .filter((r) => !r.fork && r.name.toLowerCase() !== username.toLowerCase())
    .sort((a, b) => {
      if (b.stargazers_count !== a.stargazers_count) {
        return b.stargazers_count - a.stargazers_count;
      }
      const aDesc = a.description ? 1 : 0;
      const bDesc = b.description ? 1 : 0;
      if (bDesc !== aDesc) return bDesc - aDesc;
      return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime();
    });

  const top = candidates[0] || repos[0];
  if (!top) {
    return {
      name: username,
      description: 'Public repositories on GitHub.',
      url: `https://github.com/${username}`,
      language: null,
      stars: 0
    };
  }

  return {
    name: top.name,
    description: top.description || `Open-source repository in ${top.language || 'GitHub'}.`,
    url: top.html_url,
    language: top.language,
    stars: top.stargazers_count
  };
}

export async function fetchGitHubAnalytics(username, token) {
  const cacheKey = `${username}:${token ? 'auth' : 'pub'}`;
  const cached = cache.get(cacheKey);
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
    return cached.data;
  }

  const headers = buildHeaders(token);

  const [userRes, reposRes, prsRes, issuesRes, contribRes] = await Promise.all([
    fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { headers }),
    fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`, {
      headers
    }),
    fetch(
      `https://api.github.com/search/issues?q=${encodeURIComponent(`author:${username} type:pr`)}&per_page=1`,
      { headers }
    ),
    fetch(
      `https://api.github.com/search/issues?q=${encodeURIComponent(`author:${username} type:issue`)}&per_page=1`,
      { headers }
    ),
    fetch(`https://github.com/users/${encodeURIComponent(username)}/contributions`, {
      headers: { 'User-Agent': 'jbn-portfolio-app' }
    })
  ]);

  if (!userRes.ok) {
    throw new Error(`GitHub user fetch failed (${userRes.status})`);
  }

  const user = await userRes.json();
  const repos = reposRes.ok ? await reposRes.json() : [];
  const prsJson = prsRes.ok ? await prsRes.json() : { total_count: 0 };
  const issuesJson = issuesRes.ok ? await issuesRes.json() : { total_count: 0 };
  const contribHtml = contribRes.ok ? await contribRes.text() : '';

  const contributions = parseContributionsHtml(contribHtml);
  const starsEarned = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);

  let totalCommits = contributions.totalContributions;

  if (token) {
    try {
      const gqlRes = await fetch('https://api.github.com/graphql', {
        method: 'POST',
        headers: {
          ...headers,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          query: `query($login: String!) {
            user(login: $login) {
              contributionsCollection {
                totalCommitContributions
                restrictedContributionsCount
              }
            }
          }`,
          variables: { login: username }
        })
      });

      if (gqlRes.ok) {
        const gqlData = await gqlRes.json();
        const cc = gqlData?.data?.user?.contributionsCollection;
        if (cc && typeof cc.totalCommitContributions === 'number') {
          totalCommits = cc.totalCommitContributions + (cc.restrictedContributionsCount || 0);
        }
      }
    } catch {
      // Keep parsed contributions count when GraphQL is unavailable
    }
  }

  const payload = {
    configured: true,
    username: user.login,
    profileUrl: user.html_url,
    stats: {
      starsEarned,
      totalCommits,
      pullRequests: prsJson.total_count || 0,
      issues: issuesJson.total_count || 0,
      publicRepos: user.public_repos || repos.length
    },
    streak: {
      current: contributions.streaks.current,
      longest: contributions.streaks.longest,
      totalContributions: contributions.totalContributions
    },
    languages: computeTopLanguages(repos),
    calendar: {
      totalContributions: contributions.totalContributions,
      days: contributions.days
    },
    activity: contributions.activity,
    featuredRepo: pickFeaturedRepo(repos, user.login),
    updatedAt: new Date().toISOString()
  };

  cache.set(cacheKey, { ts: Date.now(), data: payload });
  return payload;
}

/**
 * Vercel Serverless Function: GET /api/github
 */
export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const rawUser = process.env.GITHUB_USERNAME;
  const username =
    rawUser && rawUser !== 'your-github-username' ? rawUser.trim() : DEFAULT_USERNAME;
  const rawToken = process.env.GITHUB_TOKEN;
  const token = rawToken && rawToken !== 'your-github-token-here' ? rawToken.trim() : '';

  try {
    const data = await fetchGitHubAnalytics(username, token);
    res.setHeader('Cache-Control', 's-maxage=180, stale-while-revalidate=300');
    return res.status(200).json(data);
  } catch (err) {
    return res.status(502).json({
      configured: false,
      error: err instanceof Error ? err.message : 'Unable to reach GitHub'
    });
  }
}
