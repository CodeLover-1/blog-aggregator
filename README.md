# Gator – RSS Feed Aggregator

Gator is a command-line RSS feed aggregator built with TypeScript, Node.js, PostgreSQL, and Drizzle ORM. It allows users to register accounts, follow RSS feeds, automatically fetch posts, and browse the latest articles directly from the terminal.

## Motivation

I follow a lot of blogs, and checking every site one by one is a pain. Most RSS readers are heavy desktop or web apps, so I wanted something that lived where I already work — the terminal. I built Gator to solve that: one command registers you, one command adds a feed, and one command shows you the latest posts from everything you follow. Along the way it was also a great way to learn TypeScript, PostgreSQL, and Drizzle ORM by building a real, working tool with them.

## Quick Start

### Prerequisites

- Node.js (v18 or later)
- PostgreSQL (v16 or later recommended)
- npm and Git


## Installation

1. **Clone the repository:**

   ```bash
   git clone YOUR_REPOSITORY_URL
   cd blog-aggregator
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

## PostgreSQL Setup

1. Start your PostgreSQL server.
2. Open the PostgreSQL interactive terminal:

   ```bash
   psql postgres
   ```

3. Create a database named `gator`:

   ```sql
   CREATE DATABASE gator;
   ```

4. Exit PostgreSQL:

   ```sql
   \q
   ```

## Configuration

Gator uses a configuration file named `.gatorconfig.json` in your home directory.

1. Create the configuration file:

   ```bash
   nano ~/.gatorconfig.json
   ```

2. Add the following configuration (replacing the PostgreSQL username and password with your own credentials):

   ```json
   {
     "db_url": "postgres://postgres:postgres@localhost:5432/gator?sslmode=disable",
     "current_user_name": ""
   }
   ```

## Database Migrations

Run the database migrations to create the required tables:

```bash
npx drizzle-kit migrate
```

## Usage

Gator commands use the following format:

```bash
npm run start <command> [arguments]
```

## Available Commands

### User Management

* **Register a new user:**

  ```bash
  npm run start register lane
  ```

* **Log in to an existing account:**

  ```bash
  npm run start login lane
  ```

* **List all registered users:**

  ```bash
  npm run start users
  ```

* **Reset the database:**

  ```bash
  npm run start reset
  ```

  > **Warning:** The `reset` command deletes all database records. Use it carefully.

### Feed Management

* **Add a new RSS feed and automatically follow it:**

  ```bash
  npm run start addfeed "Boot.dev Blog" https://blog.boot.dev/index.xml
  ```

* **List all available feeds:**

  ```bash
  npm run start feeds
  ```

* **Follow an existing feed:**

  ```bash
  npm run start follow https://blog.boot.dev/index.xml
  ```

* **List feeds you are following:**

  ```bash
  npm run start following
  ```

* **Unfollow a feed:**

  ```bash
  npm run start unfollow https://blog.boot.dev/index.xml
  ```

### RSS Aggregation

* **Start the RSS aggregator to fetch feeds continuously:**

  ```bash
  npm run start agg 1m
  ```

  The duration argument specifies the interval between requests.

  **Examples:**

  ```bash
  npm run start agg 10s
  npm run start agg 1m
  npm run start agg 5m
  npm run start agg 1h
  ```

  Stop the aggregator using `Ctrl + C`.

### Browse Posts

* **Display the latest two posts from followed feeds:**

  ```bash
  npm run start browse
  ```

* **Display a specific number of latest posts (e.g., 10):**

  ```bash
  npm run start browse 10
  ```

  Posts are displayed with their title, URL, feed name, publication date, and description.

## Example Workflow

Follow these steps to get started with Gator:

1. **Register a user:**

   ```bash
   npm run start register lane
   ```

2. **Add an RSS feed:**

   ```bash
   npm run start addfeed "Boot.dev Blog" https://blog.boot.dev/index.xml
   ```

3. **Start the aggregator:**

   ```bash
   npm run start agg 1m
   ```

4. **Open another terminal and browse posts:**

   ```bash
   npm run start browse
   ```

5. **Browse more posts:**

   ```bash
   npm run start browse 10
   ```

## Project Structure

```text
blog-aggregator/
├── src/
│   ├── commands/
│   │   ├── feeds.ts
│   │   ├── follows.ts
│   │   ├── posts.ts
│   │   └── users.ts
│   ├── lib/
│   │   └── db/
│   │       ├── migrations/
│   │       ├── queries/
│   │       ├── index.ts
│   │       └── schema.ts
│   ├── aggregator.ts
│   ├── config.ts
│   ├── index.ts
│   └── rss.ts
├── drizzle.config.ts
├── package.json
├── package-lock.json
└── README.md
```

## Technologies Used

* **TypeScript** – Application development and type safety.
* **Node.js** – JavaScript runtime.
* **PostgreSQL** – Relational database.
* **Drizzle ORM** – Database queries and schema management.
* **Drizzle Kit** – Database migrations.
* **Fast XML Parser** – RSS XML parsing.

## Features

* User registration and login.
* PostgreSQL database integration.
* RSS feed creation and management.
* Follow and unfollow RSS feeds.
* Continuous RSS feed aggregation.
* Automatic post storage in PostgreSQL.
* Browse the latest posts from followed feeds.
* Configurable aggregation intervals.
* Database reset functionality.

## License

This project was developed as part of the Boot.dev backend development curriculum for learning backend engineering, TypeScript, PostgreSQL, and database integration.


## Contributing

Contributions, bug reports, and suggestions are welcome.
Open an issue to discuss the change you want to make.
Fork the repository and create a branch for your work.
Make your changes and test them against a local PostgreSQL database.
Keep commits focused and write clear commit messages.
Open a pull request describing what changed and why.
