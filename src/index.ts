import { Elysia } from "elysia";
import { swagger } from "@elysiajs/swagger";
import { note } from "./note";

const app = new Elysia()
  .use(swagger())
  .use(note)
  .get("/", ({ path }) => path)
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);
