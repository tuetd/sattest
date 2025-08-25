const express = require('express');
const path = require('path');

const app = express();
const PORT = 4200;

// Serve static files from angular-aceprep/src directory
app.use(express.static(path.join(__dirname, 'angular-aceprep/src')));

// Serve the main HTML file
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'angular-aceprep/src/index.html'));
});

// Catch all handler for Angular routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'angular-aceprep/src/index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Angular AcePrep server running on http://0.0.0.0:${PORT}`);
  console.log('Serving Angular application from angular-aceprep/src directory');
});