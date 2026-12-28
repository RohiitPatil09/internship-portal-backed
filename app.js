const express = require('express');
const app = express();
const PORT = 3000;

const students = [
  { id: 1, name: "Rohit Patil", course: "BCA", city: "Surat" },
  { id: 2, name: "Harshiv", course: "BCA", city: "Surat" },
  { id: 3, name: "Priya Sharma", course: "BCA", city: "Surat" }
];

function layout(title, body) {
  return `
  <html><head><title>${title}</title>
  <style>
    body { font-family: Arial; margin: 0; background: #f4f4ff; }
    nav { background: #6a11cb; padding: 15px; text-align: center; }
    nav a { color: white; margin: 0 15px; text-decoration: none; font-weight: bold; }
    .box { max-width: 600px; margin: 40px auto; background: white; padding: 30px; border-radius: 15px; box-shadow: 0 5px 20px rgba(0,0,0,0.1); }
    h1 { color: #6a11cb; }
    .btn { display: inline-block; background: #6a11cb; color: white; padding: 10px 20px; border-radius: 8px; text-decoration: none; margin-top: 15px; }
    .card { background: #f4f4ff; padding: 15px; border-radius: 10px; margin: 10px 0; }
  </style></head>
  <body>
    <nav><a href="/">Home</a><a href="/about">About</a><a href="/students">Students</a><a href="/contact">Contact</a></nav>
    <div class="box">${body}</div>
  </body></html>`;
}

app.get('/', (req, res) => {
  res.send(layout("Home", `
    <h1>Welcome to Student Management Website</h1>
    <p>This is a simple Express.js project built to learn Routing and Dynamic Routes. Here you can view all students, their details, and learn how Express.js works.</p>
    <p><b>Explore the Website:</b></p>
    <ul>
      <li><b>About</b> - Know about this project</li>
      <li><b>Students</b> - View all students list</li>
      <li><b>Contact</b> - Get in touch with us</li>
    </ul>
    <a class="btn" href="/students">View Students →</a>
  `));
});
app.get('/about', (req, res) => {
  res.send(layout("About", `
    <h1>About Us</h1>
    <p>Welcome to our Student Management Website. This website is built using <b>Node.js and Express.js</b> as a part of our college project.</p>
    <p>Our main goal is to learn how a real backend works - like <b>Routing, Dynamic Routes, and Server Handling.</b> This project helps us understand how data flows from the server to the browser.</p>
    <p><b>What we have learned in this project:</b></p>
    <ul>
      <li>How to create an Express Server</li>
      <li>How to create different Routes like Home, About, Students</li>
      <li>How to use Dynamic Routing with Student ID</li>
    </ul>
    <p>This is just the beginning. In the future, we will add a database and a login system to make it a complete web application.</p>
    <a class="btn" href="/">Back to Home</a>
  `));
});

app.get('/students', (req, res) => {
  let list = students.map(s => `<div class="card"><b>${s.name}</b> - ${s.course} <br><a href="/students/${s.id}">View →</a></div>`).join('');
  res.send(layout("Students", `<h1>Our Students</h1>${list}<a class="btn" href="/">Back to Home</a>`));
});

// DESIGN + DETAILS WALA DETAIL PAGE
app.get('/students/:id', (req, res) => {
  const student = students.find(s => s.id == req.params.id);
  if (!student) return res.send(layout("Not Found", `<h1>Student Not Found</h1><a class="btn" href="/students">Back to Students</a>`));
  res.send(layout("Student Details", `
    <h1>Student Details</h1>
    <div class="card">
      <p><b>ID:</b> ${student.id}</p>
      <p><b>Name:</b> ${student.name}</p>
      <p><b>Course:</b> ${student.course}</p>
      <p><b>City:</b> ${student.city}</p>
    </div>
    <p style="color:green"><b>✅ Dynamic Route Working!</b></p>
    <a class="btn" href="/students">← Back to Students</a>
  `));
});

app.get('/contact', (req, res) => {
  res.send(layout("Contact", `<h1>Contact Us</h1><p><b>Email:</b> rohit@example.com</p><p><b>Phone:</b> +91 98765 43210</p><p><b>City:</b> Surat, Gujarat</p><a class="btn" href="/">Back to Home</a>`));
});

app.listen(PORT, () => {
  console.log(`Express Server is running at http://localhost:${PORT}`);
});