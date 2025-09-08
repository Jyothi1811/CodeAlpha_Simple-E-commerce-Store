const express = require('express');
const bodyParser = require('body-parser');
const session = require('express-session');
const fs = require('fs');
const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(session({ secret: 'secret', resave: false, saveUninitialized: true }));

// Routes
app.get('/', (req, res) => res.sendFile(__dirname + '/views/login.html'));
app.get('/register', (req, res) => res.sendFile(__dirname + '/views/register.html'));

app.post('/register', (req, res) => {
  const { username, password } = req.body;
  const users = JSON.parse(fs.readFileSync('users.json'));
  users.push({ username, password });
  fs.writeFileSync('users.json', JSON.stringify(users));
  res.redirect('/');
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const users = JSON.parse(fs.readFileSync('users.json'));
  const user = users.find(u => u.username === username && u.password === password);
  if (user) {
    req.session.user = user;
    res.redirect('/home');
  } else {
    res.send('<h2>Invalid credentials</h2><a href="/">Try again</a>');
  }
});

app.get('/home', (req, res) => {
  if (!req.session.user) return res.redirect('/');
  res.sendFile(__dirname + '/views/home.html');
});

app.get('/product', (req, res) => {
  if (!req.session.user) return res.redirect('/');
  res.sendFile(__dirname + '/views/product.html');
});

app.get('/cart', (req, res) => {
  if (!req.session.user) return res.redirect('/');
  res.sendFile(__dirname + '/views/cart.html');
});

// ✅ Success message route
app.post('/order-success', (req, res) => {
  if (!req.session.user) return res.redirect('/');
  const { product, amount } = req.body;

  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Order Success</title>
      <style>
        body {
          font-family: 'Segoe UI', sans-serif;
          background-color: #f4f4f4;
          text-align: center;
          padding-top: 100px;
        }
        .success-box {
          background: white;
          display: inline-block;
          padding: 30px;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .success-box h2 {
          color: #28a745;
        }
        .success-box a {
          display: inline-block;
          margin-top: 20px;
          padding: 10px 15px;
          background-color: #007bff;
          color: white;
          border-radius: 4px;
          text-decoration: none;
        }
        .success-box a:hover {
          background-color: #0056b3;
        }
      </style>
    </head>
    <body>
      <div class="success-box">
        <h2>✅ Order Placed Successfully!</h2>
        <p>You ordered: <strong>${product}</strong></p>
        <p>Total Amount: ₹${amount}</p>
        <a href="/home">Back to Home</a>
      </div>
    </body>
    </html>
  `);
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));