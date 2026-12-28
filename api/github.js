/**
 * Vercel Serverless Function: /api/github
 * Reads optional server-side env vars (never exposed to the browser).
 * Falls back to unconfigured status so the frontend uses placeholder layout data.
 */
export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const username = process.env.GITHUB_USERNAME;
  if (!username || username === 'your-github-username') {
    return res.status(200).json({
      configured: false,
      message: 'Sample placeholder mode active. Set GITHUB_USERNAME in .env to enable live stats.'
    });
  }

  return res.status(200).json({
    configured: true,
    username
  });
}
