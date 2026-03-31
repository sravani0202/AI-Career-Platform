const express = require('express');
const cors = require('cors');
const { PORT } = require('./config');
const analyzeRoutes = require('./routes/analyzeRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api', analyzeRoutes);

app.listen(PORT, () => console.log(`Server running on ${PORT}`));