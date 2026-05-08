require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const todoRoutes = require('./routes/todoRoutes');

const app = express();

app.use(cors()); 
// app.use(
//   cors({
//     origin: process.env.FRONTEND_URL,
//   })
// );
app.use(express.json());
app.use(helmet());

// const limiter = rateLimit({
//   windowMs: 20 * 60 * 1000, // 15 minutos minutos | 1seg | 1000 milisegundos o 900000 milisegundos 
//   max: 200, // límite de 100 peticiones por IP
// });


// app.use(limiter);

app.use('/api/todos', todoRoutes);

const PORT = process.env.PORT || 4000;

const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Error connecting to MongoDB:', error.message);
    process.exit(1);
  }
};

startServer();
