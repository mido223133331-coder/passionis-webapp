const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Serve the static site (assumes project root is one level up from examples)
const siteRoot = path.join(__dirname, '..');
app.use(express.static(siteRoot, { index: 'index.html' }));

// Simple API endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'passionis-examples-node' });
});

app.listen(PORT, () => {
  console.log(`Express static server running on http://localhost:${PORT}`);
});
