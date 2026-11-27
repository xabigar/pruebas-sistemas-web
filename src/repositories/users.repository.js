let users = [];

function findAll() {
  return users;
}

function save(user) {
  users.push(user);
  return user;
}

function reset() {
  users = [];
}

module.exports = {
  findAll,
  save,
  reset,
};
