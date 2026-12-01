import { appendFileSync } from "node:fs";

const token = process.env.VERCEL_TOKEN;

if (!token) {
  console.error("VERCEL_TOKEN is missing.");
  process.exit(1);
}

const PROJECT_NAME = "marketing-website-wwuq";
const TEAM_SLUG = "challengehubcompany-8789";

const targetDomains = new Set([
  "challengehub.com.ng",
  "www.challengehub.com.ng",
  "marketing-website-wwuq.vercel.app",
  "marketing-website-woef.vercel.app",
]);

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function getJson(path) {
  let lastError;

  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const response = await fetch(`https://api.vercel.com${path}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    });

    if (response.ok) {
      return response.json();
    }

    const body = await response.text();
    lastError = new Error(
      `${path} failed (${response.status}): ${body.slice(0, 300)}`
    );

    // Retry only for rate limits and temporary server errors.
    if (response.status !== 429 && response.status < 500) {
      throw lastError;
    }

    const retryAfter = Number(response.headers.get("retry-after"));
    const waitMs = Number.isFinite(retryAfter) ? retryAfter * 1000 : attempt * 2000;
    console.warn(`Retrying ${path} in ${waitMs}ms...`);
    await sleep(waitMs);
  }

  throw lastError;
}

async function listProjects(teamId) {
  const params = new URLSearchParams({ limit: "100" });
  if (teamId) params.set("teamId", teamId);

  const data = await getJson(`/v10/projects?${params.toString()}`);
  return Array.isArray(data) ? data : data.projects ?? [];
}

function pickProject(projects) {
  const unique = Array.from(
    new Map(projects.filter(Boolean).map((project) => [project.id, project])).values()
  );

  const byDomain = unique.find((project) =>
    (project.alias ?? []).some((alias) => targetDomains.has(alias.domain))
  );

  if (byDomain) return byDomain;

  const byExactName = unique.find((project) => project.name === PROJECT_NAME);
  if (byExactName) return byExactName;

  const byName = unique.filter((project) =>
    /challengehub|marketing-website/i.test(project.name ?? "")
  );

  return byName.length === 1 ? byName[0] : null;
}

const candidates = [];

// Fastest and most reliable path: ask Vercel which team owns the domain,
// then list only that team's projects.
try {
  const domainInfo = await getJson("/v5/domains/challengehub.com.ng");
  const teamId = domainInfo?.domain?.teamId;
  const teamProjects = await listProjects(teamId);

  console.log(
    `Domain lookup found ${teamProjects.length} project(s)` +
      (teamId ? ` in team ${teamId}` : "") +
      "."
  );

  candidates.push(...teamProjects);
} catch (error) {
  console.warn(`Domain lookup failed: ${error.message}`);
}

if (!pickProject(candidates)) {
  try {
    candidates.push(...(await listProjects()));
  } catch (error) {
    console.warn(`Could not list personal projects: ${error.message}`);
  }

  try {
    const teams = await getJson("/v2/teams?limit=100");

    for (const team of teams.teams ?? []) {
      try {
        candidates.push(...(await listProjects(team.id)));
      } catch (error) {
        console.warn(
          `Could not list projects for ${team.name ?? team.id}: ${error.message}`
        );
      }
    }
  } catch (error) {
    console.warn(`Could not list teams: ${error.message}`);
  }
}

const project = pickProject(candidates);

if (!project) {
  const names = Array.from(
    new Set(candidates.map((item) => item.name).filter(Boolean))
  );

  console.error("Could not find the Vercel project using this token.");
  console.error(
    `Looked for: ${[...targetDomains].join(", ")} or "${PROJECT_NAME}".`
  );
  console.error(`Available projects: ${names.join(", ") || "none"}`);
  console.error(
    "If the token is valid, the workflow will fall back to linking the known project."
  );
  process.exit(1);
}

if (!project.accountId || !project.id) {
  console.error("Vercel returned an incomplete project record.");
  process.exit(1);
}

appendFileSync(
  process.env.GITHUB_ENV,
  `VERCEL_ORG_ID=${project.accountId}\nVERCEL_PROJECT_ID=${project.id}\n`
);

console.log(`Using Vercel project: ${project.name} (${project.id})`);
console.log(`Known fallback: ${TEAM_SLUG}/${PROJECT_NAME}`);
