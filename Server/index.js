const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

// Routes
const authRoutes = require('./routes/auth.routes');
const otpRoutes = require('./routes/otp.routes');
const accountRoutes = require('./routes/account.routes');

app.use('/api/auth', authRoutes);
app.use('/api/otp', otpRoutes);
app.use('/api/accounts', accountRoutes);

app.get('/', (req, res) => res.send('Server running ✅'));

mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(8000, () => console.log('🚀 Server running on port 8000')))
  .catch(err => console.error('❌ MongoDB connection failed:', err));
