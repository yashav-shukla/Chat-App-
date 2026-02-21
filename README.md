# Chat App

A minimal Node.js web app that serves a form, persists submitted values to a file, and displays saved data. Built with the native `http` and `fs` modules (no framework).

---


## Tech Stack

- **Runtime:** Node.js
- **Server:** `http` (built-in)
- **Storage:** `fs` — values stored in `formValues.txt`

---

## Prerequisites

- [Node.js](https://nodejs.org/) (v14+ recommended)

---

## Setup

```bash
# Clone the repo (or navigate to project folder)
cd "Chat App"

# Install dependencies
npm install
```

---

## Running the App

```bash
npm start
```

Server runs at **http://localhost:3000**.

---

## Routes

| Method | Path       | Description                          |
|--------|------------|--------------------------------------|
| `GET`  | `/`        | Form + list of saved values          |
| `POST` | `/message` | Submit form; value saved to file     |
| `GET`  | `/read`    | Raw read of saved data (plain HTML)  |

---

## Project Structure

```
Chat App/
├── app.js           # HTTP server and route handlers
├── formValues.txt   # Persisted form data (created at runtime)
├── package.json
├── package-lock.json
└── README.md
```

---

## Scripts

| Command     | Action                    |
|------------|---------------------------|
| `npm start`| Start server (`node app.js`) |
| `npm test` | Placeholder (no tests yet)   |

---

## For Maintainers / Devs

- **Data file:** `formValues.txt` is the only persistence. It’s created/overwritten on first POST to `/message`. No DB.
- **Form field:** Form uses `name="username"`; submitted value is parsed from the body and written as a single string. Multiple submissions overwrite the file.
- **Port:** Server listens on `3000`. Change in `app.js` (last line) if needed.
- **Adding tests:** `npm test` is a stub; add a test runner and tests when you’re ready.
- **Extending:** Consider moving route logic into separate handlers or adding Express later if the app grows.

---

## License

ISC
## Author

**Yashav Shukla**  


---
