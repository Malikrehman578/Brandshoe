require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const app = express();
app.use(express.json());
app.get('/api/health', (req,res)=> res.json({ok:true}));
const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/shoemart')
  .then(()=> app.listen(PORT, ()=> console.log('Server running on', PORT)))
  .catch(err=> console.error(err));
