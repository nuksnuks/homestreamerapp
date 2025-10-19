const express = require('express');
const cors = require('cors');
const { sequelize, User } = require('./models');

const app = express();
app.use(cors());
app.use(express.json());

sequelize.sync();
app.get('/', (req, res) => {
  res.send('Welcome to the Media Center API');
}
);

// Usernames
app.get('/api/usernames', async (req, res) => {
  try {
    const users = await User.findAll({ attributes: ['username'] });
    res.json(users.map(user => user.username));
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch usernames' });
  }
}
);
app.get('/api/passwords', async (req, res) => {
  try {
    const users = await User.findAll({ attributes: ['password'] });
    res.json(users.map(user => user.password));
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch passwords' });
  }
}
);

// Register endpoint
app.post('/api/register', async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.create({ username, password });
    res.json({ id: user.id, username: user.username });
  } catch (err) {
    res.status(400).json({ error: 'Username already exists' });
  }
});

// Login endpoint
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ where: { username } });
  if (!user || user.password !== password) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  res.json({ id: user.id, username: user.username });
});

app.listen(3001, () => console.log('Server running on port 3001'));