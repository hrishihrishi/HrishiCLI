declare const hrishicli_VERSION: string | undefined;
declare const hrishicli_OPENTUI_LIBC: string | undefined;

const version =
  typeof hrishicli_VERSION === "string" ? hrishicli_VERSION : "dev";
const args = process.argv.slice(2);

if (args.includes("--version") || args.includes("-v")) {
  console.log(`hrishicli ${version}`);
} else if (args.includes("--help") || args.includes("-h")) {
  console.log(`hrishicli ${version}

Usage:
  hrishicli [options]

Options:
  -h, --help       Show this help message
  -v, --version    Show the installed hrishicli version

Environment:
  API_URL          Override the hrishicli API endpoint`);
} else if (args.length > 0) {
  console.error(
    `Unknown option: ${args[0]}\nRun 'hrishicli --help' for usage.`,
  );
  process.exitCode = 1;
} else {
  if (typeof hrishicli_OPENTUI_LIBC === "string" && hrishicli_OPENTUI_LIBC) {
    process.env.OPENTUI_LIBC = hrishicli_OPENTUI_LIBC;
  }
  await import("./app");
}
