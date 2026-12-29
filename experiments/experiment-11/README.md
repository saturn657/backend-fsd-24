# Experiment 11: Dockerize the Node.js + MongoDB app

## Run locally with Docker

Make sure Docker Desktop is running, then run these commands in this folder:

```bash
docker compose up --build
```

The API will be available at http://localhost:5000. MongoDB runs in a separate container and stores data in the named `mongo_data` volume.

## Test

- GET http://localhost:5000/ returns an API status message.
- GET http://localhost:5000/students returns the student list.
- POST http://localhost:5000/students with JSON such as:

```json
{
  "name": "Aarav",
  "age": 21,
  "course": "CSE"
}
```

Stop the containers with `docker compose down`. To also remove the database volume, use `docker compose down -v`.
