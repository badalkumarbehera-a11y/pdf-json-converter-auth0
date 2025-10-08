// get-auth0-info.mjs
import fetch from "node-fetch";

const domain = process.env.AUTH0_MANAGEMENT_API_DOMAIN;
const clientId = process.env.AUTH0_MANAGEMENT_CLIENT_ID;
const clientSecret = process.env.AUTH0_MANAGEMENT_CLIENT_SECRET;

if (!domain || !clientId || !clientSecret) {
  console.error("❌ Missing required environment variables.");
  process.exit(1);
}

// Get Management API token
async function getToken() {
  const res = await fetch(`https://${domain}/oauth/token`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      client_id: clientId,
      client_secret: clientSecret,
      audience: `https://${domain}/api/v2/`,
      grant_type: "client_credentials",
    }),
  });

  const data = await res.json();
  if (data.error) {
    console.error("❌ Auth0 token error:", data);
    process.exit(1);
  }

  return data.access_token;
}

// Fetch all roles
async function getRoles(token) {
  const res = await fetch(`https://${domain}/api/v2/roles`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  return data;
}

// Fetch all database connections
async function getConnections(token) {
  const res = await fetch(`https://${domain}/api/v2/connections`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  return data.filter((c) => c.strategy === "auth0"); // only database type
}

(async () => {
  console.log("🔑 Fetching Auth0 Management API Token...");
  const token = await getToken();
  console.log("✅ Token retrieved.\n");

  console.log("📋 Fetching Roles...");
  const roles = await getRoles(token);
  console.table(
    roles.map((r) => ({ name: r.name, id: r.id, description: r.description }))
  );

  console.log("\n🔗 Fetching Connections...");
  const connections = await getConnections(token);
  console.table(connections.map((c) => ({ name: c.name, id: c.id })));

  console.log("\n✅ Done!");
})();
