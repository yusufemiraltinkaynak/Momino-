require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ ok: true, message: 'Techstarts API' });
});

// API routes (ileride buraya route'lar eklenecek)
// app.use('/api/users', require('./routes/users'));
// app.use('/api/reports', require('./routes/reports'));

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
