// Rules from SPEC.md.
const LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // without 0, O, 1, I and L

// random(n) gives a whole number from 0 to n - 1. The tests use a fixed one.
function newCode(usedCodes, random) {
  for (;;) {
    const code = Array.from({ length: 6 }, () => LETTERS[random(LETTERS.length)]).join("");
    if (!usedCodes.includes(code)) return code;
  }
}

// guest: { name, code, arrived } with arrived as "" or a time like "18:05". Returns { guest, problem }.
function findForEntry(guests, typed) {
  const code = typed.trim().toUpperCase();
  const guest = guests.find((g) => g.code === code);
  if (!guest) return { problem: "This code is not on the list." };
  if (guest.arrived) return { problem: `${guest.name} is already in, since ${guest.arrived}.` };
  return { guest, problem: "" };
}

if (typeof module !== "undefined") module.exports = { LETTERS, newCode, findForEntry };
