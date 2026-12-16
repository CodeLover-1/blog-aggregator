import { setUser, readConfig } from "../config.js";
import {
  createUser,
  getUser,
  deleteAllUsers,
  getUsers,
} from "../lib/db/queries/users.js";

// Login command handler.
export async function handlerLogin(
  cmdName: string,
  ...args: string[]
): Promise<void> {
  if (args.length !== 1) {
    throw new Error("Login command requires a username");
  }

  const username = args[0];

  const user = await getUser(username);

  if (!user) {
    throw new Error(`User ${username} does not exist`);
  }

  setUser(user.name);

  console.log(`Logged in as: ${user.name}`);
}

// Register command handler.
export async function handlerRegister(
  cmdName: string,
  ...args: string[]
): Promise<void> {
  if (args.length !== 1) {
    throw new Error("Register command requires a username");
  }

  const username = args[0];

  const user = await createUser(username);

  setUser(user.name);

  console.log(`User ${user.name} created successfully!`);
}

// Reset command handler.
export async function handlerReset(
  cmdName: string,
  ...args: string[]
): Promise<void> {
  console.log("Resetting database...");

  await deleteAllUsers();

  console.log("Database reset successfully!");
}

// List all users and identify the current user.
export async function handlerUsers(
  cmdName: string,
  ...args: string[]
): Promise<void> {
  const users = await getUsers();
  const config = readConfig();

  for (const user of users) {
    if (user.name === config.currentUserName) {
      console.log(`* ${user.name} (current)`);
    } else {
      console.log(`* ${user.name}`);
    }
  }
}