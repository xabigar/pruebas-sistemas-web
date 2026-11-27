const repository = require("../repositories/users.repository");
const isValidEmail = require("../utils/email.validator");

async function getAllUsers() {
  return repository.findAll();
}

async function createUser(user) {
  if (!user.name) {
    throw new Error("Name is required");
  }

  if (!isValidEmail(user.email)) {
    throw new Error("Invalid email");
  }

  return repository.save(user);
}

module.exports = {
  getAllUsers,
  createUser,
};
