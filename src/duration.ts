export function parseDuration(durationStr: string): number {
  const regex = /^(\d+)(ms|s|m|h)$/;

  const match = durationStr.match(regex);

  if (!match) {
    throw new Error(
      "Invalid duration. Use formats like 1s, 1m, 1h, or 500ms"
    );
  }

  const amount = parseInt(match[1], 10);
  const unit = match[2];

  switch (unit) {
    case "ms":
      return amount;

    case "s":
      return amount * 1000;

    case "m":
      return amount * 60 * 1000;

    case "h":
      return amount * 60 * 60 * 1000;

    default:
      throw new Error("Invalid duration unit");
  }
}