import type { User } from "../lib/db/schema.js";
import { deleteFeedFollow } from "../lib/db/queries/feeds.js";

import {
  getFeedByUrl,
  createFeedFollow,
  getFeedFollowsForUser,
} from "../lib/db/queries/feeds.js";

// Follow an existing feed.
export async function handlerFollow(
  cmdName: string,
  user: User,
  ...args: string[]
): Promise<void> {
  if (args.length !== 1) {
    throw new Error("Follow command requires a feed URL");
  }

  const url = args[0];

  const feed = await getFeedByUrl(url);

  if (!feed) {
    throw new Error(`Feed not found: ${url}`);
  }

  const feedFollow = await createFeedFollow(user.id, feed.id);

  console.log("Feed followed successfully!");
  console.log(`Feed: ${feedFollow.feedName}`);
  console.log(`User: ${feedFollow.userName}`);
}

// List feeds followed by the current user.
export async function handlerFollowing(
  cmdName: string,
  user: User,
  ...args: string[]
): Promise<void> {
  if (args.length !== 0) {
    throw new Error("Following command does not accept arguments");
  }

  const follows = await getFeedFollowsForUser(user.id);

  console.log(`Feeds followed by ${user.name}:`);

  for (const follow of follows) {
    console.log(`* ${follow.feedName}`);
  }
}

// Unfollow a feed.
export async function handlerUnfollow(
  cmdName: string,
  user: User,
  ...args: string[]
): Promise<void> {
  if (args.length !== 1) {
    throw new Error("Unfollow command requires a feed URL");
  }

  const feedUrl = args[0];

  await deleteFeedFollow(user.id, feedUrl);

  console.log(`Successfully unfollowed feed: ${feedUrl}`);
}