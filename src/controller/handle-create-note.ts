import { createNote } from "@/service/create-note";
import type { Context } from "hono";

export const handleCreateNote = async (c: Context) => {
  const { title, content } = await c.req.json();

  const note = await createNote(title, content);

  return c.json({ status: 200, message: "Note created", data: note });
};
