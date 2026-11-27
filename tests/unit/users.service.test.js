// Test unitario del servicio, con el repositorio simulado (mock).

jest.mock("../../src/repositories/users.repository");

const repository = require("../../src/repositories/users.repository");
const service = require("../../src/services/users.service");

describe("Users service", () => {
  // Los mocks recuerdan las llamadas: se limpian antes de cada test para que no se arrastren de uno a otro.
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // createUser() es asíncrona: todos los tests usan async/await.
  // C1 · sin nombre → Error y no guarda nada
  test("throws error if name is missing", async () => {
    await expect(
      service.createUser({ email: "a@a.com" })
    ).rejects.toThrow("Name is required");
    expect(repository.save).not.toHaveBeenCalled();
  });

  // C2 · email no válido → Error y no guarda nada
  test("throws error if email is invalid", async () => {
    // Arrange + Act + Assert
    await expect(
      service.createUser({ name: "Alice", email: "invalid" })
    ).rejects.toThrow("Invalid email");
    // Si la validación falla, no se debe guardar nada
    expect(repository.save).not.toHaveBeenCalled();
  });

  // C3 · datos válidos → llama a repository.save y devuelve el usuario
  test("creates user with valid data", async () => {
    // Arrange: el repositorio mock devuelve lo que decidimos nosotros
    const user = { name: "Alice", email: "a@a.com" };
    repository.save.mockReturnValue(user);
    // Act
    const result = await service.createUser(user);
    // Assert
    expect(repository.save).toHaveBeenCalledWith(user);
    expect(result).toEqual({ name: "Alice", email: "a@a.com" });
  });

  // Extra (no es uno de los casos C1-C3): fallo del repositorio simulado con mockRejectedValue.
  test("propagates the error if the repository fails", async () => {
    repository.save.mockRejectedValue(new Error("fallo"));

    await expect(
      service.createUser({ name: "Alice", email: "a@a.com" })
    ).rejects.toThrow("fallo");
  });
});
