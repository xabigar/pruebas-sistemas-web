function isValidEmail(email) {
  if (!email) return false;

  const regex = /\S+@\S+\.\S+/;
  return regex.test(email);
}

module.exports = isValidEmail;
