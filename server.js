require('dotenv').config();

// imports
const express = require('express');
const mongoose = require('mongoose');
const productRoutes = require('./routes/product.route');

// express app
const app = express();

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false })); // accept forms

// routes
app.get('/', (req, res) => {
  res.send("Hello Express App");
});

app.use('/api/products', productRoutes);

// db connection and running the server
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to the database");
    app.listen(3000, () => {
      console.log("Running on port 3000");
    })
  })
  .catch(() => {
    console.log("Connection failed");
  })