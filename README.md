Gator – RSS Feed Aggregator

Gator is a command-line RSS feed aggregator built with TypeScript, Node.js, PostgreSQL, and Drizzle ORM.

It allows users to register accounts, follow RSS feeds, automatically fetch posts, and browse the latest articles directly from the terminal.

Prerequisites

Before running Gator, make sure you have installed:

Node.js (v18 or later recommended)
PostgreSQL (v16 or later recommended)
npm
Git
Installation

Clone the repository:

bash
git clone YOUR_REPOSITORY_URL
cd blog-aggregator


Install dependencies:

bash
npm install

PostgreSQL Setup

Start your PostgreSQL server.

Create a database named gator:

sql
CREATE DATABASE gator;


For example, connect using:

bash
psql postgres


Then create the database:

sql
CREATE DATABASE gator;

Configuration

Gator uses a configuration file named .gatorconfig.json in your home directory.

Create the file:

bash
nano ~/.gatorconfig.json


Add your PostgreSQL connection string and current username:

json
{
  "db_url": "postgres://postgres:postgres@localhost:5432/gator?sslmode=disable",
  "current_user_name": ""
}


Replace the username and password in the connection string with your own PostgreSQL credentials.

Database Migrations

Run the database migrations:

bash
npx drizzle-kit migrate


This creates the required database tables.

Running Gator

Start the CLI using:

bash
npm run start <command> [arguments]

Available Commands
User Management

Register a new user:

bash
npm run start register lane


Log in:

bash
npm run start login lane


List all users:

bash
npm run start users


Reset the database:

bash
npm run start reset


Warning: The reset command deletes database records. Use it carefully.

Feed Management

Add and automatically follow an RSS feed:

bash
npm run start addfeed "Boot.dev Blog" https://blog.boot.dev/index.xml


List available feeds:

bash
npm run start feeds


Follow an existing feed:

bash
npm run start follow https://blog.boot.dev/index.xml


List feeds you follow:

bash
npm run start following


Unfollow a feed:

bash
npm run start unfollow https://blog.boot.dev/index.xml

Aggregation

Start fetching RSS feeds every minute:

bash
npm run start agg 1m


Other supported duration examples:

bash
npm run start agg 10s
npm run start agg 5m
npm run start agg 1h


Stop the aggregator using Ctrl+C.

Browse Posts

Display the latest two posts from followed feeds:

bash
npm run start browse


Display the latest ten posts:

bash
npm run start browse 10

Example Workflow

Register a user:

bash
npm run start register lane


Add a feed:

bash
npm run start addfeed "Boot.dev Blog" https://blog.boot.dev/index.xml


Start the aggregator in one terminal:

bash
npm run start agg 1m


In another terminal, browse your posts:

bash
npm run start browse

Technologies Used
TypeScript
Node.js
PostgreSQL
Drizzle ORM
Drizzle Kit
Fast XML Parser
RSS
Project Structure
text
src/
├── commands/
│   ├── feeds.ts
│   ├── follows.ts
│   ├── posts.ts
│   └── users.ts
├── lib/
│   └── db/
│       ├── queries/
│       ├── migrations/
│       ├── index.ts
│       └── schema.ts
├── aggregator.ts
├── config.ts
├── index.ts
└── rss.ts

License

This project was created as a learning project while working through the Boot.dev backend development curriculum.