import {
  handlerLogin,
  handlerRegister,
  handlerReset,
  handlerUsers,
} from "./commands/users.js";
import {
  handlerAgg,
  handlerAddFeed,
  handlerFeeds,
} from "./commands/feeds.js";
import {
  handlerFollow,
  handlerFollowing,
  handlerUnfollow,
} from "./commands/follows.js";
import { middlewareLoggedIn } from "./middleware.js";
import { handlerBrowse } from "./commands/posts.js";

// A handler takes a command name and optional string arguments.
type CommandHandler = (
  cmdName: string,
  ...args: string[]
) => Promise<void>;

// Maps command names to their handlers.
type CommandsRegistry = Record<string, CommandHandler>;

// Register a command in the registry.
function registerCommand(
  registry: CommandsRegistry,
  cmdName: string,
  handler: CommandHandler
): void {
  registry[cmdName] = handler;
}

// Execute a registered command.
async function runCommand(
  registry: CommandsRegistry,
  cmdName: string,
  ...args: string[]
): Promise<void> {
  const handler = registry[cmdName];

  if (!handler) {
    throw new Error(`Unknown command: ${cmdName}`);
  }

  await handler(cmdName, ...args);
}

// Main function.
async function main(): Promise<void> {
  const registry: CommandsRegistry = {};

  // Register commands.
  registerCommand(registry, "login", handlerLogin);
  registerCommand(registry, "register", handlerRegister);
  registerCommand(registry, "reset", handlerReset);
  registerCommand(registry, "users", handlerUsers);
  registerCommand(registry, "agg", handlerAgg);
  registerCommand(registry, "feeds", handlerFeeds);
    registerCommand(
    registry,
    "addfeed",
    middlewareLoggedIn(handlerAddFeed)
    );

    registerCommand(
    registry,
    "follow",
    middlewareLoggedIn(handlerFollow)
    );

    registerCommand(
    registry,
    "following",
    middlewareLoggedIn(handlerFollowing)
    );
    registerCommand(
    registry,
    "unfollow",
    middlewareLoggedIn(handlerUnfollow)
    );
    registerCommand(
    registry,
    "browse",
    middlewareLoggedIn(handlerBrowse)
    );

  // Get CLI arguments.
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Error: Not enough arguments provided");
    process.exit(1);
  }

  // Separate command name and its arguments.
  const cmdName = args[0];
  const cmdArgs = args.slice(1);

  try {
    await runCommand(registry, cmdName, ...cmdArgs);
    process.exit(0);
  } catch (error) {
    console.error(
      error instanceof Error ? error.message : error
    );
    process.exit(1);
  }
}

main();
