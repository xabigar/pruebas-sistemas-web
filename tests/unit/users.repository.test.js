// Test unitario del repositorio.

const repository = require("../../src/repositories/users.repository");

describe("Users repository", () => {
  // El array `users` del repositorio es estado compartido: guarda datos entre un test y el siguiente.
  // Sin este reset, el estado de un test contaminaría al siguiente y el resultado dependería del orden.
  beforeEach(() => {
    repository.reset();
  });

  // C1 · save guarda un usuario y findAll lo devuelve
  test("save stores a user", () => {
    // Arrange
    const alice = { name: "Alice", email: "alice@example.com" };
    // Act
    repository.save(alice);
    // Assert
    const users = repository.findAll();
    expect(users.length).toBe(1);
    expect(users[0].name).toBe("Alice");
  });

  // C2 · findAll devuelve varios, en orden (el que falla sin beforeEach)
  test("findAll returns multiple users", () => {
    // Arrange
    repository.save({ name: "Alice", email: "alice@example.com" });
    repository.save({ name: "Bob", email: "bob@example.com" });
    // Act
    const users = repository.findAll();
    // Assert
    expect(users.length).toBe(2);
    expect(users[1].name).toBe("Bob");
  });
});
