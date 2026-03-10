const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

// Udostępnij pliki statyczne z folderu 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Fallback dla każdej innej ścieżki -> zwracamy index.html
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
  console.log(`Aplikacja nasłuchuje na porcie ${port}`);
});
