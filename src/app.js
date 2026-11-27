const path = require("path");
const express = require("express");
const usersRoutes = require("./routes/users.routes");
const webRoutes = require("./routes/web.routes");

const app = express();

// Vistas EJS: solo las usa la parte web (las páginas que prueba Playwright).
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.json()); // API: cuerpos JSON
app.use(express.urlencoded({ extended: false })); // web: formularios HTML

app.use("/users", usersRoutes); // API REST (Jest + SuperTest)
app.use("/", webRoutes); // páginas web (Playwright)

module.exports = app;
