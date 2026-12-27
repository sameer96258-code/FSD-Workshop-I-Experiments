# Experiment 9: Student REST API

Express and Mongoose API for creating, listing, updating, and deleting students
in MongoDB.

## Setup

1. Start a local MongoDB server, or prepare an Atlas cluster and database user.
2. Install dependencies with `npm install`.
3. Copy `.env.example` to `.env` and set `MONGODB_URI` to your local or Atlas
   connection string. Keep `.env` out of Git.
4. Start the API with `npm start`. It listens on port 3000 by default and starts
   only after MongoDB connects.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/` | API status |
| `POST` | `/students` | Create a student; returns `201` |
| `GET` | `/students` | List students |
| `PUT` | `/students/:id` | Update supplied student fields |
| `DELETE` | `/students/:id` | Delete a student |

Send JSON with `rollNo`, `name`, `age`, and `branch` to create a student:

```json
{
  "rollNo": "ECE201",
  "name": "Anaya",
  "age": 20,
  "branch": "ECE"
}
```

Use the MongoDB `_id` returned by POST for PUT and DELETE. PUT accepts one or
more of `rollNo`, `name`, `age`, and `branch`, for example `{"age":21}`.
Invalid input or IDs return `400`; missing students return `404`.
