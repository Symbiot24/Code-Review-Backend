require('dotenv').config();
const express = require('express');
const aiRoutes = require('./src/routes/ai.routes');
const app = express();
const cors = require('cors');

app.use(express.json());

app.use(cors());

app.get('/', (req, res) => {
  res.send('Hello World');
});

app.use('/ai', aiRoutes);

app.listen(3001, () => {
  console.log('Server is running on port 3001');
});
