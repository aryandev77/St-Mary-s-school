
// Sample serverless function.
// Live at /api/ping once deployed.

export default async () =>
  Response.json({
    ok: true,
    school: "St. Mary's School, Bhadohi",
    time: new Date().toISOString()
  });

export const config = {
  path: "/api/ping"
};
