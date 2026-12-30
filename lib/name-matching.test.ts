import assert from "node:assert/strict";
import { test } from "node:test";
import { letterDistance, rankMatches, scoreNames, standardizeName } from "./name-matching.ts";
import { testNames, watchlistNames } from "./screening-data.ts";

test("counts the letters that differ", () => {
  assert.equal(letterDistance("kitten", "sitting"), 3);
  assert.equal(letterDistance("", "abc"), 3);
  assert.equal(letterDistance("same", "same"), 0);
});

test("writes spellings of the same name one way", () => {
  const groups = [
    ["Юсупов", "Yusupov", "Iusupov", "Jusupow"],
    ["Павел Чичиков", "Pavel Chichikov", "Pawel Tschitschikow", "Pavel Čičikov"],
    ["Евгений", "Evgeny", "Yevgeny", "Jewgeni", "Evgenii"],
    ["Илья", "Ilya", "Ilia", "Ilja"],
    ["Ҳасан", "Хасан", "Khasan", "Xasan"],
    ["Oʻtkir", "O'tkir", "Ўткир"],
  ];
  for (const group of groups) {
    assert.equal(new Set(group.map(standardizeName)).size, 1, group.map(standardizeName).join(" / "));
  }
});

test("scores identical names 100 in either word order", () => {
  assert.equal(scoreNames("Bender, Ostap", "Ostap Bender"), 100);
});

test("gives the same score in both directions", () => {
  for (const { name } of testNames) {
    for (const listed of watchlistNames) assert.equal(scoreNames(name, listed), scoreNames(listed, name));
  }
});

test("scores empty and symbol-only input 0", () => {
  for (const input of ["", "   ", "123", "!?"]) assert.equal(scoreNames(input, "Ostap Bender"), 0);
});

test("misses Cyrillic when standard spelling is off", () => {
  assert.ok(scoreNames("Остап Бендер", "Ostap Bender", false) < 20);
  assert.equal(scoreNames("Остап Бендер", "Ostap Bender"), 100);
});

test("ranks the right person first", () => {
  assert.equal(rankMatches("Jewgeni Basarow", watchlistNames)[0].name, "Evgeny Bazarov");
  assert.equal(rankMatches("Mirza Karim Kutidor", watchlistNames)[0].name, "Mirzakarim Qutidor");
});

test("no single setting is perfect on the demo names", () => {
  const scored = testNames.map((t) => ({ ...t, score: rankMatches(t.name, watchlistNames)[0].score }));
  for (let limit = 50; limit <= 100; limit++) {
    const mistakes = scored.filter((t) => t.score >= limit !== t.isListed);
    assert.ok(mistakes.length > 0, `limit ${limit} makes no mistakes`);
  }
});
