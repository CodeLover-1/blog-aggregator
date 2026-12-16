import { getUser } from "./lib/db/queries/users.js";
import { readConfig } from "./config.js";
import type { User } from "./lib/db/schema.js";

// Normal command handler.
export type CommandHandler = (
  cmdName: string,
  ...args: string[]
) => Promise<void>;

// Command handler that requires a logged-in user.
export type UserCommandHandler = (
  cmdName: string,
  user: User,
  ...args: string[]
) => Promise<void>;

// Middleware that checks whether a user is logged in.
export function middlewareLoggedIn(
  handler: UserCommandHandler
): CommandHandler {
  return async (cmdName: string, ...args: string[]): Promise<void> => {
    const config = readConfig();

    const user = await getUser(config.currentUserName);

    if (!user) {
      throw new Error(`User ${config.currentUserName} not found`);
    }

    await handler(cmdName, user, ...args);
  };
}