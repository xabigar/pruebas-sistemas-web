// «Middleware de autenticación: 401» y «Probar el middleware con req, res y next falsos»).
// Se llama a la función con un req, un res y un next inventados.
const authMiddleware = require("../../src/middleware/auth.middleware");

function crearRes() {
  return { status: jest.fn().mockReturnThis(), json: jest.fn() };
}

describe("Auth middleware", () => {
  // C1 · sin cabecera → 401 y no llama a next()
  test("sin cabecera: responde 401 y no llama a next()", () => {
    // Arrange
    const req = { headers: {} };
    const res = crearRes();
    const next = jest.fn();
    // Act
    authMiddleware(req, res, next);
    // Assert
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ error: "Unauthorized" });
    expect(next).not.toHaveBeenCalled();
  });

  // C2 · con cabecera → next() y no responde
  test("con cabecera: llama a next() y no responde", () => {
    const req = { headers: { authorization: "token" } };
    const res = crearRes();
    const next = jest.fn();

    authMiddleware(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(res.status).not.toHaveBeenCalled();
  });
});
