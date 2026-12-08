# Around The U.S. — Express + MongoDB API

REST API for "Around The U.S.", a photo-sharing app. Built with Node.js, Express and TypeScript, and backed by a MongoDB database through Mongoose.

## Endpoints

### Users

| Method | Route | Description |
|---|---|---|
| `GET` | `/users` | List all users |
| `GET` | `/users/me` | Current user |
| `GET` | `/users/:id` | A user by `_id` |
| `POST` | `/users` | Create a user (`name`, `about`, `avatar`) |
| `PATCH` | `/users/me` | Update the profile (`name`, `about`) |
| `PATCH` | `/users/me/avatar` | Update the avatar |

### Cards

| Method | Route | Description |
|---|---|---|
| `GET` | `/cards` | List all cards |
| `POST` | `/cards` | Create a card (`name`, `link`) |
| `DELETE` | `/cards/:id` | Delete a card |
| `PUT` | `/cards/:id/likes` | Like a card |
| `DELETE` | `/cards/:id/likes` | Remove the like |

Every response that returns a card includes a computed `isLiked` boolean for the current user.

## Error handling

A single centralized middleware formats every error as `{ "message": "..." }`.

| Status | When |
|---|---|
| `400` | Invalid data (Mongoose validation error) or a malformed `_id` |
| `404` | User, card or route not found |
| `500` | Unexpected server error (details are logged, not exposed) |

## Features

- Mongoose schemas and models for users and cards, with length rules and a regex validator for image URLs.
- References between collections (`owner` and `likes` point to users).
- Likes handled with MongoDB's `$addToSet` and `$pull`, so a user can like a card only once.
- Centralized error handler and a not-found handler.
- Modular structure: routes, controllers, models and middleware kept separate.
- Linting with ESLint and Prettier, and shared editor settings with EditorConfig.

## Technologies

- **Node.js** and **Express 5**
- **TypeScript**, compiled with `tsc` and run in development with `tsx`
- **MongoDB** and **Mongoose**
- **ESLint**, **Prettier** and **EditorConfig**

## Project structure

```
src/
├── controllers/   cards.ts · users.ts
├── middleware/    error-handler.ts
├── models/        card.ts · user.ts
├── routes/        cards.ts · users.ts · index.ts
├── types/         express/index.d.ts
└── app.ts         entry point
```

## Getting started

Requires Node.js and a MongoDB server running locally on port `27017`.

```bash
npm install
npm run dev
```

The API runs at `http://localhost:3000` and uses a database named `aroundb`.

| Script | What it does |
|---|---|
| `npm run dev` | Starts the server with hot reload |
| `npm run build` | Compiles TypeScript into `dist/` |
| `npm run start` | Runs the compiled server |
| `npm run lint` | Checks the code with ESLint |

## Note on authorization

Authentication is not implemented yet. A temporary middleware in `src/app.ts` attaches a fixed user to every request (`req.user`), so all cards created through the API share the same owner. To try the project, create a user with `POST /users` and set its `_id` in that middleware. This will be replaced by real authentication.
