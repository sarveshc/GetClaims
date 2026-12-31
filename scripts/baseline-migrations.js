// The production tables were created before migration history was kept, which makes
// `prisma migrate deploy` stop with P3005. This records an early migration as applied
// only when its table already exists. It changes no tables and is safe to re-run.
const { execFileSync } = require("child_process");
const { PrismaClient } = require("@prisma/client");

const EARLY_MIGRATIONS = [
  ["20260530191659_init", "ContactSubmission"],
  ["20261123000000_add_subscribers", "Subscriber"],
];

async function main() {
  const prisma = new PrismaClient();
  let tables;
  try {
    const rows = await prisma.$queryRaw`SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'`;
    tables = new Set(rows.map((r) => r.table_name));
  } finally {
    await prisma.$disconnect();
  }

  for (const [migration, table] of EARLY_MIGRATIONS) {
    if (!tables.has(table)) {
      console.log(`baseline: ${table} is missing, leaving ${migration} to be applied`);
      continue;
    }
    try {
      execFileSync(process.execPath, [require.resolve("prisma/build/index.js"), "migrate", "resolve", "--applied", migration], { stdio: "pipe" });
      console.log(`baseline: recorded ${migration} as already applied`);
    } catch (err) {
      const output = `${err.stdout || ""}${err.stderr || ""}`;
      // P3008: recorded on an earlier deploy
      if (!output.includes("P3008")) throw new Error(output || err.message);
    }
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
