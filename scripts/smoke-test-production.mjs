const baseUrl = process.env.SMOKE_TEST_BASE_URL;

if (!baseUrl) {
  console.error("Missing SMOKE_TEST_BASE_URL environment variable.");
  process.exit(1);
}

const normalizedBaseUrl = baseUrl.replace(/\/+$/, "");

const checks = [
  { path: "/", expectedStatus: 200, label: "Homepage" },
  { path: "/blog", expectedStatus: 200, label: "Blog" },
  { path: "/giris", expectedStatus: 200, label: "Giris" },
  { path: "/kayit", expectedStatus: 200, label: "Kayit" },
  { path: "/videolar", expectedStatus: 200, label: "Videolar" },
  { path: "/api/health", expectedStatus: 200, label: "Health API" },
  { path: "/profil", expectedStatus: 307, label: "Profil redirect", manualRedirect: true },
  { path: "/admin", expectedStatus: 307, label: "Admin redirect", manualRedirect: true },
];

const results = [];

for (const check of checks) {
  const response = await fetch(`${normalizedBaseUrl}${check.path}`, {
    redirect: check.manualRedirect ? "manual" : "follow",
  });

  const passed = response.status === check.expectedStatus;
  const location = response.headers.get("location");

  results.push({
    ...check,
    receivedStatus: response.status,
    passed,
    location,
  });
}

for (const result of results) {
  const status = result.passed ? "PASS" : "FAIL";
  const suffix = result.location ? ` -> ${result.location}` : "";
  console.log(
    `[${status}] ${result.label}: expected ${result.expectedStatus}, got ${result.receivedStatus}${suffix}`,
  );
}

const failed = results.filter((result) => !result.passed);

if (failed.length > 0) {
  process.exit(1);
}

console.log("Production smoke test passed.");
