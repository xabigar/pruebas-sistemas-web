// Controlador de la parte web: usa el mismo servicio que la API,
// pero responde con páginas HTML (vistas EJS) en lugar de JSON.
const usersService = require("../services/users.service");

async function home(req, res) {
  const users = await usersService.getAllUsers();
  res.render("index", { users, created: req.query.creado === "1" });
}

function newUserForm(req, res) {
  res.render("new-user", { error: null, values: { name: "", email: "" } });
}

async function createUser(req, res) {
  const values = { name: req.body.name || "", email: req.body.email || "" };

  try {
    await usersService.createUser(values);
    // Post/Redirect/Get: al recargar la página no se vuelve a enviar el formulario.
    res.redirect("/?creado=1");
  } catch (error) {
    res.status(400).render("new-user", { error: error.message, values });
  }
}

module.exports = {
  home,
  newUserForm,
  createUser,
};
