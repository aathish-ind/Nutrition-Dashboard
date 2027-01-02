import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const database = JSON.parse(await readFile(new URL("../food-database.json", import.meta.url), "utf8"));
const log = JSON.parse(await readFile(new URL("../data/nutrition-log.json", import.meta.url), "utf8"));

test("food database has a foods array and unique stable IDs", () => {
  assert.ok(Array.isArray(database.foods));
  const ids = database.foods.map(food => food.id);
  assert.ok(ids.length > 0);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.every(id => typeof id === "string" && id.length > 0));
});

test("each food has a positive serving and valid nutrition values", () => {
  for (const food of database.foods) {
    assert.equal(typeof food.name, "string", food.id);
    assert.ok(Number.isFinite(food.serving?.quantity) && food.serving.quantity > 0, food.id);
    assert.ok(typeof food.serving?.unit === "string" && food.serving.unit.length > 0, food.id);
    for (const [key, value] of Object.entries(food.nutrition || {})) {
      assert.ok(value === null || (Number.isFinite(value) && value >= 0), food.id + ": " + key);
    }
  }
});

test("nutrition log has the expected empty-or-populated structure", () => {
  assert.equal(log.schemaVersion, 1);
  assert.ok(Array.isArray(log.entries));
  for (const entry of log.entries) {
    assert.ok(typeof entry.id === "string" && entry.id.length > 0);
    assert.ok(/^\\d{4}-\\d{2}-\\d{2}$/.test(entry.date));
    assert.ok(typeof entry.food === "string" && entry.food.length > 0);
    assert.ok(Number.isFinite(entry.quantity) && entry.quantity > 0);
    assert.ok(typeof entry.unit === "string" && entry.unit.length > 0);
  }
});
