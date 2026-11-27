const usersService = require("../services/users.service");

async function getUsers(req, res) {
  const users = await usersService.getAllUsers();
  res.status(200).json(users);
}

async function createUser(req, res) {
  try {
    const user = await usersService.createUser(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

module.exports = {
  getUsers,
  createUser,
};
