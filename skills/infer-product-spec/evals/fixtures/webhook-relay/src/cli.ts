import { captureAndForward, replayEvent } from "./relay";

export const CLI_HELP = `
webhook-relay <command> [options]

Commands:
  listen --port <n> --forward <url> [--secret <hmac>]   Capture incoming HTTP webhooks to local SQLite and forward to target URL
  replay <event-id> [--forward <url>]                   Re-send a previously captured webhook payload to target URL
`;

export async function runCli(argv: string[], db: any) {
  const [cmd, ...rest] = argv;
  if (cmd === "listen") {
    return captureAndForward(rest, db);
  }
  if (cmd === "replay") {
    return replayEvent(rest[0], rest.slice(1), db);
  }
  process.stderr.write(CLI_HELP);
  return 2;
}
