require('dotenv').config();
console.log('MONGO_URI:', process.env.MONGO_URI); // Debug: print the MongoDB URI
const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
