import { fetchFeed } from "../rss.js";
import { readConfig } from "../config.js";
import { getUser } from "../lib/db/queries/users.js";
import { createFeed, getFeeds} from "../lib/db/queries/feeds.js";
import type { Feed, User } from "../lib/db/schema.js";
import { createFeedFollow } from "../lib/db/queries/feeds.js";
import { scrapeFeeds } from "../aggregator.js";
import { parseDuration } from "../duration.js";


// Aggregator command handler.
export async function handlerAgg(
  cmdName: string,
  ...args: string[]
): Promise<void> {
  if (args.length !== 1) {
    throw new Error(
      "Agg command requires a time_between_reqs argument"
    );
  }

  const timeBetweenRequests = parseDuration(args[0]);

  console.log(`Collecting feeds every ${args[0]}...`);

  // Start scraping immediately.
  scrapeFeeds().catch((error) => {
    console.error("Error scraping feeds:", error);
  });

  // Continue scraping at the requested interval.
  const interval = setInterval(() => {
    scrapeFeeds().catch((error) => {
      console.error("Error scraping feeds:", error);
    });
  }, timeBetweenRequests);

  // Wait until Ctrl+C.
  await new Promise<void>((resolve) => {
    process.on("SIGINT", () => {
      console.log("Shutting down feed aggregator...");
      clearInterval(interval);
      resolve();
    });
  });
}

// Print feed information.
export function printFeed(feed: Feed, user: User): void {
  console.log("Feed created successfully!");
  console.log(`ID: ${feed.id}`);
  console.log(`Name: ${feed.name}`);
  console.log(`URL: ${feed.url}`);
  console.log(`User: ${user.name}`);
  console.log(`User ID: ${feed.userId}`);
}

// Add feed command handler.
export async function handlerAddFeed(
  cmdName: string,
  user: User,
  ...args: string[]
): Promise<void> {
  if (args.length !== 2) {
    throw new Error("Addfeed command requires a name and URL");
  }

  const name = args[0];
  const url = args[1];

  const feed = await createFeed(name, url, user.id);

  const feedFollow = await createFeedFollow(user.id, feed.id);

  console.log("Feed added and followed successfully!");
  console.log(`Feed: ${feedFollow.feedName}`);
  console.log(`User: ${feedFollow.userName}`);
}

// List all feeds.
export async function handlerFeeds(
  cmdName: string,
  ...args: string[]
): Promise<void> {
  if (args.length !== 0) {
    throw new Error("Feeds command does not accept arguments");
  }

  const feeds = await getFeeds();

  for (const feed of feeds) {
    console.log(`* ${feed.name} (${feed.url}) - ${feed.userName}`);
  }
}