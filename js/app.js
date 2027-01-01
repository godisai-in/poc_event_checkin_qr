// Connects the page to the rules. The rules themselves are in the other files.
const data = loadData();

const random = (n) => crypto.getRandomValues(new Uint32Array(1))[0] % n;

onSubmit("guest-form", (form) => {
  const name = form.get("name").trim();
  if (!name) return "Enter a name.";
  const guest = { name, code: newCode(data.guests.map((g) => g.code), random), arrived: "" };
  data.guests.push(guest);
  showQr(guest);
  return "";
});

onSubmit("checkin-form", (form) => {
  const { guest, problem } = findForEntry(data.guests, form.get("code"));
  if (!problem) guest.arrived = new Date().toTimeString().slice(0, 5);
  return problem;
});

function showQr(guest) {
  const rows = qrRows(guest.code);
  const canvas = byId("qr");
  const SIZE = 8;
  canvas.width = canvas.height = (rows.length + 8) * SIZE; // 4 empty squares on each side
  const pen = canvas.getContext("2d");
  pen.fillStyle = "#fff";
  pen.fillRect(0, 0, canvas.width, canvas.height);
  pen.fillStyle = "#000";
  rows.forEach((line, r) => [...line].forEach((bit, c) => { if (bit === "1") pen.fillRect((c + 4) * SIZE, (r + 4) * SIZE, SIZE, SIZE); }));
  canvas.setAttribute("aria-label", `QR code ${guest.code}`);
  byId("qr-name").textContent = `${guest.name}: ${guest.code}`;
  byId("qr-box").hidden = false;
}

function draw() {
  byId("count").textContent = `${data.guests.filter((g) => g.arrived).length} of ${data.guests.length} have arrived.`;
  fill("guests", data.guests.map((g) => row(`${g.name}, ${g.code}: ${g.arrived ? `in since ${g.arrived}` : "not here yet"}`,
    button("Show QR", () => showQr(g)))), "No guests yet.");
}

draw();
