import { listNoteById } from "@/service/list-note-by-id";
import type { Context } from "hono";

export const handleNoteById = async (c: Context) => {
  const { id } = c.req.param();

  const note = await listNoteById(id);

  return c.json({ status: 200, data: note });
};
