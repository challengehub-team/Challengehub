import { appendFileSync } from "node:fs";

const token = process.env.VERCEL_TOKEN;

if (!token) {
  console.error("VERCEL_TOKEN is missing.");
  process.exit(1);
}

const targetDomains = new Set([
  "challengehub.com.ng",
  "www.challengehub.com.ng",
  "marketing-website-woef.vercel.app",
  "marketing-website-wwuq.vercel.app",
]);

async function getJson(path) {
  const response = await fetch(`https://api.vercel.com${path}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`${path} failed (${response.status}): ${body.slice(0, 300)}`);
  }

  return response.json();
}

async function listProjects(teamId) {
  const params = new URLSearchParams({ limit: "100" });
  if (teamId) params.set("teamId", teamId);

  const data = await getJson(`/v10/projects?${params.toString()}`);
  return Array.isArray(data) ? data : data.projects ?? [];
}

const projects = [];

try {
  projects.push(...(await listProjects()));
} catch (error) {
  console.warn(`Could not list personal projects: ${error.message}`);
}

try {
  const teams = await getJson("/v2/teams?limit=100");

  for (const team of teams.teams ?? []) {
    try {
      projects.push(...(await listProjects(team.id)));
    } catch (error) {
      console.warn(`Could not list projects for ${team.name ?? team.id}: ${error.message}`);
    }
  }
} catch (error) {
  console.warn(`Could not list teams: ${error.message}`);
}

const uniqueProjects = Array.from(
  new Map(projects.map((project) => [project.id, project])).values()
);

const matchesDomain = (project) =>
  (project.alias ?? []).some((alias) => targetDomains.has(alias.domain));

let project = uniqueProjects.find(matchesDomain);

if (!project) {
  const nameMatches = uniqueProjects.filter((item) =>
    /challengehub|marketing-website/i.test(item.name ?? "")
  );

  if (nameMatches.length === 1) {
    project = nameMatches[0];
  }
}

if (!project) {
  console.error("Could not find the Vercel project using this token.");
  console.error(
    `Available projects: ${
      uniqueProjects.map((item) => item.name).join(", ") || "none"
    }`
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

console.log(`Using Vercel project: ${project.name}`);
