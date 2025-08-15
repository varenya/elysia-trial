import { Elysia, t } from "elysia";
class Note {
  constructor(public data: string[] = ["Moonhalo"]) { }
  add(note: string) {
    this.data.push(note);
    return this.data;
  }
  remove(index: number) {
    return this.data.splice(index, 1);
  }
  update(index: number, note: string) {
    return (this.data[index] = note);
  }
}

export const note = new Elysia({ prefix: "/note" })
  .decorate("note", new Note())
  .get("/", ({ note }) => note.data)
  .post(
    "/",
    ({ note, body: { data } }) => {
      return note.add(data);
    },
    {
      body: t.Object({
        data: t.String(),
      }),
    },
  )
  .get(
    "/:index",
    ({ note, params: { index }, status }) =>
      note.data[index] ?? status(404, "oh no :("),
    {
      params: t.Object({ index: t.Number() }),
    },
  )
  .delete(
    "/:index",
    ({ note, params: { index }, status }) => {
      if (index in note.data) return note.remove(index);
      return status(422);
    },
    {
      params: t.Object({ index: t.Number() }),
    },
  )
  .patch(
    "/:index",
    ({ note, params: { index }, body: { data }, status }) => {
      if (index in note.data) return note.update(index, data);
      return status(422);
    },
    {
      params: t.Object({ index: t.Number() }),
      body: t.Object({ data: t.String() }),
    },
  );
