// Test unitario del validador de email.

// Función pura: misma entrada, mismo resultado.

const isValidEmail = require("../../src/utils/email.validator");

describe("Email validator", () => {
  // C1 · sin email → false (la primera línea corta)
  test("empty email returns false", () => {
    // Arrange
    const email = "";
    // Act
    const result = isValidEmail(email);
    // Assert
    expect(result).toBe(false);
  });

  // C2 · email con formato válido → true
  test("valid email returns true", () => {
    // Arrange
    const email = "alice@example.com";
    // Act
    const result = isValidEmail(email);
    // Assert
    expect(result).toBe(true);
  });

  // C3 · email sin @ ni punto → false
  test("invalid email returns false", () => {
    // Arrange
    const email = "invalid";
    // Act
    const result = isValidEmail(email);
    // Assert
    expect(result).toBe(false);
  });
});
