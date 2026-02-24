import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { swagger } from "@elysiajs/swagger";
import { connectDB } from "./db";
import { taskRoutes } from "./routes/tasks";

const app = new Elysia()
    .use(cors())
    .use(swagger())
    .use(taskRoutes)
    .listen(13000);

await connectDB();

console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`);
console.log(`Swagger documentation: http://${app.server?.hostname}:${app.server?.port}/swagger`);
