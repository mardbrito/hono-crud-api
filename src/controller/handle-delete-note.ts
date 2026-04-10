import { deleteNote } from "@/service/delete-note";
import type { Context } from "hono";

export const handleDeleteNote = async (c: Context) => {
  const { id } = c.req.param();
  const note = await deleteNote(id);

  return c.json({ status: 200, message: "Note deleted", data: note });
};
