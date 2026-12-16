import {
  getNextFeedToFetch,
  markFeedFetched,
} from "./lib/db/queries/feeds.js";

import { createPost } from "./lib/db/queries/posts.js";
import { fetchFeed } from "./rss.js";

export async function scrapeFeeds(): Promise<void> {
  const feed = await getNextFeedToFetch();

  if (!feed) {
    console.log("No feeds available to fetch.");
    return;
  }

  console.log(`Fetching feed: ${feed.name}`);

  const rssFeed = await fetchFeed(feed.url);

  await markFeedFetched(feed.id);

  for (const item of rssFeed.channel.item) {
    const publishedAt = item.pubDate
      ? new Date(item.pubDate)
      : null;

    const validPublishedAt =
      publishedAt && !isNaN(publishedAt.getTime())
        ? publishedAt
        : null;

    const post = await createPost(
      item.title,
      item.link,
      item.description || null,
      validPublishedAt,
      feed.id
    );

    if (post) {
      console.log(`Saved post: ${post.title}`);
    }
  }
}