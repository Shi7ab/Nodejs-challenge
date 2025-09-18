# Mini Message Board

A simple web application built with **Node.js**, **Express**, and **EJS**, where users can view a message board, submit new messages, and view individual message details.

This project is based on [The Odin Project](https://www.theodinproject.com/lessons/node-path-nodejs-mini-message-board) assignment.

---

## Table of Contents

- [Features](#features)  
- [Installation](#installation)  
- [Usage](#usage)  
- [Project Structure](#project-structure)  
- [Routes](#routes)  
- [Sample Data](#sample-data)  
- [Styling](#styling)  
- [Contribution](#contribution)  
- [License](#license)  

---

## Features

- Display a list of messages with author, message text, and timestamp.  
- Form to submit a new message (author name + message text).  
- A detail page for each message (“Open” a message).  
- Redirect user back to home after form submission.  
- Clean, basic UI using EJS templating.  

---

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/YOUR_USERNAME/mini-messageboard.git
   cd mini-messageboard
npm install
(Optional) Make sure you have Node.js installed (v12+ recommended).

Usage
Start the server:

bash
نسخ الكود
npm start
Open your browser and go to:

arduino
نسخ الكود
http://localhost:3000/
Use the New Message link to go to the form, fill it out, submit, and see your message displayed.

Click an Open link next to a message to see its details page.

Project Structure
pgsql
نسخ الكود
mini-messageboard/
│
├── app.js
├── package.json
├── public/
│   └── style.css
├── routes/               # contains route definitions
│   └── index.js
└── views/                # EJS templates
    ├── index.ejs
    ├── form.ejs
    └── message.ejs
app.js — entry point, server setup, middleware, static files.

routes/index.js — handles routes /, /new (GET + POST), /message/:id (detail).

views/ — EJS templates for pages.

public/style.css — CSS for styling the UI.

Routes
Method	Path	Description
GET	/	Display list of messages.
GET	/new	Show form for creating new message.
POST	/new	Handle form submission, add message.
GET	/message/:id	Show a single message’s details.

Sample Data
At server start, the app uses an in-memory array with sample messages:

js
نسخ الكود
const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];
New messages are appended to this array (not persisted to a database).

Styling
Static CSS file public/style.css is served using express.static(...).

Templates link to it via <link rel="stylesheet" href="/style.css">.

If you see Cannot GET /style.css, ensure:

Folder named exactly public and file named style.css inside it.

app.use(express.static(path.join(__dirname, "public"))); is in app.js.

The <link> tag in your EJS templates uses /style.css path.

Browser cache is cleared (Hard refresh).

Contribution
If you’d like to contribute, feel free to:

Improve styling or responsive design.

Add message deletion or editing.

Persist messages with a database (e.g., SQLite, MongoDB).

Add input validation or error handling.

License
This project is for learning purposes, following The Odin Project curriculum. Use and modify as you like; if 
