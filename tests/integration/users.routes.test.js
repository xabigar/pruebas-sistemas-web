// EJERCICIO 4 (resuelto): test de integración con SuperTest.
// Aquí NO hay mocks: cada petición atraviesa rutas, middleware, controlador, servicio y repositorio reales.
const request = require("supertest");
const app = require("../../src/app");
const repository = require("../../src/repositories/users.repository");

describe("Users routes", () => {
  // El repositorio real guarda estado en memoria: se vacía antes de cada test.
  beforeEach(() => {
    repository.reset();
  });

  // C1 · GET /users → 200
  test("GET /users returns 200", async () => {
    const res = await request(app).get("/users");

    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  // C2 · POST sin cabecera → 401
  test("POST /users without authorization header returns 401", async () => {
    const res = await request(app)
      .post("/users")
      .send({ name: "Alice", email: "a@a.com" });

    expect(res.status).toBe(401);
    expect(res.body).toEqual({ error: "Unauthorized" });
  });

  // C3 · POST con autenticación → 201 y el usuario
  test("POST /users with authorization header returns 201 and the created user", async () => {
    const res = await request(app)
      .post("/users")
      .set("Authorization", "token")
      .send({ name: "Alice", email: "a@a.com" });

    expect(res.status).toBe(201);
    expect(res.body.name).toBe("Alice");
    expect(repository.findAll()).toHaveLength(1); // se ha guardado en el repositorio real
  });

  // Caso extra: el error de validación del servicio llega hasta la respuesta HTTP.
  test("POST /users with an invalid email returns 400", async () => {
    const res = await request(app)
      .post("/users")
      .set("Authorization", "token")
      .send({ name: "Alice", email: "invalid" });

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: "Invalid email" });
  });

  // Caso extra (diapositiva «Los códigos de estado»): una ruta que no existe devuelve 404.
  test("GET /no-existe returns 404", async () => {
    const res = await request(app).get("/no-existe");

    expect(res.status).toBe(404);
  });
});
