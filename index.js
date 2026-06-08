const express = require('express')
const cors = require('cors');
const app = express()
const port = 3030
const dotenv = require('dotenv');
dotenv.config();

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const authRoutes = require('./routes/auth');
const profileRoutes = require('./routes/profile'); 

app.use('/api/auth', authRoutes);
app.use('/api', profileRoutes);
app.use('/products', require('./routes/products')); // Add this line to include product routes


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})