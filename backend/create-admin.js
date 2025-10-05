const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();
const User = require('./models/User');
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/shoemart').then(async ()=>{
  const existing = await User.findOne({ username: 'malikrehman09' });
  if(existing){ console.log('Admin already exists'); process.exit(); }
  const pw = await bcrypt.hash('123321', 10);
  await User.create({ username: 'malikrehman09', passwordHash: pw });
  console.log('admin created (username: malikrehman09, password: 123321)');
  process.exit();
}).catch(e=> { console.error(e); process.exit(1); });
