const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const authRoutes = require('./routes/auth');
const leaveRoutes = require('./routes/leaves');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

// routes
app.use('/auth', authRoutes);
app.use('/leaves', leaveRoutes);

app.get('/', (req, res) => res.json({ ok: true, msg: 'Employee Leave Management API' }));

mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('Mongo connection error', err);
    process.exit(1);
  });
