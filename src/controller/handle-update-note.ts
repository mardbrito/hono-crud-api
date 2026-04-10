import { updateNote } from "@/service/update-note";
import type { Context } from "hono";

export const handleUpdateNote = async (c: Context) => {
  const { id } = c.req.param();
  const { title, content } = await c.req.json();

  const note = await updateNote(id, title, content);

  return c.json({ status: 200, message: "Note updated", data: note });
};
