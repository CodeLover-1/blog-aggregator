
import { eq } from "drizzle-orm";

import { db } from "../index.js";
import { users } from "../schema.js";

// Create a new user
export async function createUser(name: string) {
  const [result] = await db
    .insert(users)
    .values({
      name: name,
    })
    .returning();

  return result;
}

// Get an existing user by name
export async function getUser(name: string) {
  const [result] = await db
    .select()
    .from(users)
    .where(eq(users.name, name));

  return result;
}

// Delete all users from the database
export async function deleteAllUsers() {
  await db.delete(users);
}

// Get all users from the database
export async function getUsers() {
  return await db.select().from(users);
}