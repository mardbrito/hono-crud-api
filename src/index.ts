import { Hono } from "hono";
import { handleAllNotes } from "./controller/handle-all-notes";
import { handleNoteById } from "./controller/handle-note-by-id.js";
import { handleUpdateNote } from "./controller/handle-update-note.js";
import { handleDeleteNote } from "./controller/handle-delete-note.js";
import { handleCreateNote } from "./controller/handle-create-note.js";

const app = new Hono();
/*  .sync() ensures your model schema is applied to the DB. In dev, 
it helps auto-create the table if not present. */

// await sequelizeInstance.sync();

app.get("/notes", handleAllNotes);
app.get("/notes/:id", handleNoteById);
app.post("/notes", handleCreateNote);
app.put("/notes/:id", handleUpdateNote);
app.delete("/notes/:id", handleDeleteNote);

app.get("/", (c) => {
  return c.text("🔥 Hello Hono!");
});

export default app;
