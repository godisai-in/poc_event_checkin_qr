const test = require("node:test");
const assert = require("node:assert");
const { LETTERS, newCode, findForEntry } = require("../js/checkin.js");

const guests = () => [{ name: "Kavin", code: "ABC234", arrived: "" }, { name: "Kavin", code: "XYZ789", arrived: "18:05" }];

test("a good code opens the door, also in small letters and with spaces", () => {
  assert.strictEqual(findForEntry(guests(), " abc234 ").guest.code, "ABC234");
});

test("a used code is refused, with the time", () => {
  assert.deepStrictEqual(findForEntry(guests(), "XYZ789"), { problem: "Kavin is already in, since 18:05." });
});

test("an unknown code is refused", () => {
  assert.strictEqual(findForEntry(guests(), "NOPE22").problem, "This code is not on the list.");
});

test("a code is never given twice", () => {
  const numbers = [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1];
  assert.strictEqual(newCode(["AAAAAA"], () => numbers.shift()), "BBBBBB");
});

test("codes have no letters that look like numbers", () => {
  for (const letter of "0O1IL") assert.ok(!LETTERS.includes(letter), letter);
});
