const express = require('express');
const path = require('path');
const { validateEmail } = require('./validation_mail.js');

const app = express();
const port = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Serve index.html on the root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// POST route for email validation
app.post('/validate', (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ success: false, message: 'Le champ "email" est manquant dans le corps de la requête.' });
  }

  const validationResult = validateEmail(email);

  res.json({
    success: true,
    data: validationResult
  });
});

app.listen(port, () => {
  console.log(`Le serveur est en écoute sur http://localhost:${port}`);
});