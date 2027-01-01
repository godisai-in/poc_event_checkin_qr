# Event Check-in

A guest list for a small event. Every guest gets a code and a QR picture, and the door sees at once whether a code is valid.

A practice project of the GoDisai weekend "Become a Proper Vibe Coder". It is a proof of concept: no login, no server and no backup. The data
stays in your browser, so use made-up names and numbers only.

## Try it

```bash
git clone https://github.com/godisai-in/poc_event_checkin_qr.git
```

Open `index.html` in a browser. Nothing needs to be installed. To run the tests, you need Node.js 20 or newer:

```bash
node --test
```

## The rule that needs a test

A ticket opens the door once. The second time, the app says when the guest came in and counts nobody twice.

## What is where

| File | Job |
|---|---|
| `SPEC.md` | What the app does, its rules, and examples with numbers |
| `PLAN.md` | The steps, and ideas for what you can build next |
| `AGENTS.md`, `CLAUDE.md` | How a coding agent works in this project |
| `PROGRESS.md` | What happened, and what not to try again |
| `js/checkin.js` | The rules, without page code |
| `tests/` | The examples from `SPEC.md` as tests |
| `.claude/`, `.codex/`, `hooks/` | A hook that runs the tests when the agent wants to stop |
| `.claude/skills/`, `.agents/skills/` | The skill `add-feature`, for Claude Code and Codex |
| `SAFETY.md` | What to check before you publish |

## Practise with it

1. Read `SPEC.md`, and then try the examples under "Done means" in the browser.
2. Change one number in `js/checkin.js` and run the tests. Which one fails, and does its message help? Undo with `git restore .`
3. Choose an idea from `PLAN.md`. Write its rule into `SPEC.md` first, then ask your agent for it.

## Licence

MIT. You may use, change and share this project, also for your own work. See `LICENSE`.
