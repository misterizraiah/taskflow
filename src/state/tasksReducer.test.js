import { describe, it, expect } from "vitest";
import { tasksReducer } from "./tasksReducer.js";

const base = () => [{ id: "1", title: "A", priority: "normale", done: false }];

describe("tasksReducer", () => {
  it("ajoute", () => {
    const res = tasksReducer(base(), { type: "added", id: "2", title: "B", priority: "haute" });
    expect(res).toHaveLength(2);
    expect(res[0].id).toBe("2");
  });
  it("bascule sans muter", () => {
    const etat = base();
    const res = tasksReducer(etat, { type: "toggled", id: "1" });
    expect(res[0].done).toBe(true);
    expect(etat[0].done).toBe(false);
  });
  it("supprime", () => {
    expect(tasksReducer(base(), { type: "deleted", id: "1" })).toHaveLength(0);
  });
  it("restaure à sa position", () => {
    const t = { id: "9", title: "Z", priority: "basse", done: false };
    expect(tasksReducer(base(), { type: "restored", task: t, index: 0 })[0].id).toBe("9");
  });
  it("lève une erreur sur action inconnue", () => {
    expect(() => tasksReducer(base(), { type: "x" })).toThrow();
  });
});
