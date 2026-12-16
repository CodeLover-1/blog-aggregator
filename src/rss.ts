import { XMLParser } from "fast-xml-parser";

// RSS feed item type.
export type RSSItem = {
  title: string;
  link: string;
  description: string;
  pubDate: string;
};

// RSS feed type.
export type RSSFeed = {
  channel: {
    title: string;
    link: string;
    description: string;
    item: RSSItem[];
  };
};

// Fetch and parse an RSS feed.
export async function fetchFeed(feedURL: string): Promise<RSSFeed> {
  const response = await fetch(feedURL, {
    headers: {
      "User-Agent": "gator",
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch feed: ${response.statusText}`);
  }

  const xmlData = await response.text();

  const parser = new XMLParser({
    processEntities: false,
  });

  const parsedData = parser.parse(xmlData);

  const channel = parsedData?.rss?.channel;

  if (!channel || typeof channel !== "object") {
    throw new Error("Invalid RSS feed: channel is missing");
  }

  const { title, link, description } = channel;

  if (
    typeof title !== "string" ||
    typeof link !== "string" ||
    typeof description !== "string"
  ) {
    throw new Error("Invalid RSS feed: missing channel metadata");
  }

  // Extract feed items.
  let items: RSSItem[] = [];

  if (channel.item !== undefined) {
    const rawItems = Array.isArray(channel.item)
      ? channel.item
      : [channel.item];

    items = rawItems
      .filter(
        (item: any) =>
          item &&
          typeof item === "object" &&
          typeof item.title === "string" &&
          typeof item.link === "string" &&
          typeof item.description === "string" &&
          typeof item.pubDate === "string"
      )
      .map((item: any) => ({
        title: item.title,
        link: item.link,
        description: item.description,
        pubDate: item.pubDate,
      }));
  }

  return {
    channel: {
      title,
      link,
      description,
      item: items,
    },
  };
}