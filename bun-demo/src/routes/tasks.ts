import { Elysia, t } from "elysia";
import { db } from "../db";
import { ObjectId } from "mongodb";

export const taskRoutes = new Elysia({ prefix: "/tasks" })
    .get("/", async () => {
        const tasks = await db.collection("tasks").find().toArray();
        return tasks.map(t => ({ ...t, _id: t._id.toString() }));
    })
    .post("/", async ({ body }) => {
        const result = await db.collection("tasks").insertOne(body);
        return { id: result.insertedId.toString() };
    }, {
        body: t.Object({
            title: t.String(),
            completed: t.Optional(t.Boolean({ default: false })),
            description: t.Optional(t.String())
        })
    })
    .get("/:id", async ({ params: { id }, error }) => {
        const task = await db.collection("tasks").findOne({ _id: new ObjectId(id) });
        if (!task) return error(404, "Task not found");
        return { ...task, _id: task._id.toString() };
    })
    .put("/:id", async ({ params: { id }, body, error }) => {
        const result = await db.collection("tasks").updateOne(
            { _id: new ObjectId(id) },
            { $set: body }
        );
        if (result.matchedCount === 0) return error(404, "Task not found");
        return { msg: "updated" };
    }, {
        body: t.Partial(t.Object({
            title: t.String(),
            completed: t.Boolean(),
            description: t.String()
        }))
    })
    .delete("/:id", async ({ params: { id }, error }) => {
        const result = await db.collection("tasks").deleteOne({ _id: new ObjectId(id) });
        if (result.deletedCount === 0) return error(404, "Task not found");
        return { msg: "deleted" };
    });
