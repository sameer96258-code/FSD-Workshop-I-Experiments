# Experiment 11: Dockerize the Student API

This Dockerfile packages the Express/Mongoose API from `EXPERIMENT-9`. Build
from the repository root so Docker can access that project and use the root
`.dockerignore`.

## Build and run

```sh
docker build -f EXPERIMENT-11/Dockerfile -t fsd-student-api .
docker run --rm --name student-api -p 3000:3000 --env-file EXPERIMENT-9/.env fsd-student-api
```

Set `MONGODB_URI` in `EXPERIMENT-9/.env` before running the container. For
MongoDB running on the host with Docker Desktop, use
`mongodb://host.docker.internal:27017/studentDB`; `localhost` inside a container
refers to the container itself. An Atlas URI can also be used. Keep `.env`
private; it is ignored by Git and excluded from the Docker build context.

After startup, open <http://localhost:3000/> to check the API status, or use
`http://localhost:3000/students` to list students. The latter requires a
successful MongoDB connection.

Stop and remove the container with Ctrl+C if running in the foreground. To
start it detached, add `-d` to `docker run`, then stop it with:

```sh
docker stop student-api
```
