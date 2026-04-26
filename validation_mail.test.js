const { validateEmail } = require('./validation_mail');

describe('validateEmail', () => {
  // Test case 1: Valid email
  test(`devrait retourner valide pour un email au format correct et sans chiffre au début du nom d'utilisateur`, () => {
    const result = validateEmail('test@example.com');
    expect(result.isValid).toBe(true);
    expect(result.message).toBe("L'email est valide.");
  });

  // Test case 2: Valid email with numbers in username (but not at the start)
  test(`devrait retourner valide pour un email avec des chiffres dans le nom d'utilisateur (mais pas au début)`, () => {
    const result = validateEmail('user123name@example.com');
    expect(result.isValid).toBe(true);
    expect(result.message).toBe("L'email est valide.");
  });

  // Test case 3: Invalid email format (missing @)
  test(`devrait retourner invalide pour un email sans "@"`, () => {
    const result = validateEmail('testexample.com');
    expect(result.isValid).toBe(false);
    expect(result.message).toBe("Le format de l'email est invalide.");
  });

  // Test case 4: Invalid email format (missing domain)
  test(`devrait retourner invalide pour un email sans nom de domaine`, () => {
    const result = validateEmail('test@.com');
    expect(result.isValid).toBe(false);
    expect(result.message).toBe("Le format de l'email est invalide.");
  });

  // Test case 5: Invalid email format (missing top-level domain)
  test(`devrait retourner invalide pour un email sans domaine de premier niveau`, () => {
    const result = validateEmail('test@example');
    expect(result.isValid).toBe(false);
    expect(result.message).toBe("Le format de l'email est invalide.");
  });

  // Test case 6: Username starts with a digit (invalid)
  test(`devrait retourner invalide si le nom d'utilisateur commence par un chiffre`, () => {
    const result = validateEmail('1user@example.com');
    expect(result.isValid).toBe(false);
    expect(result.message).toBe("Le nom d'utilisateur (avant le '@') ne doit pas commencer par un chiffre.");
  });

  // Test case 7: Email is empty
  test(`devrait retourner invalide si l'email est une chaîne vide`, () => {
    const result = validateEmail('');
    expect(result.isValid).toBe(false);
    expect(result.message).toBe("L'email doit être une chaîne de caractères non vide.");
  });

  // Test case 8: Email is not a string
  test(`devrait retourner invalide si l'email n'est pas une chaîne`, () => {
    const result = validateEmail(123);
    expect(result.isValid).toBe(false);
    expect(result.message).toBe("L'email doit être une chaîne de caractères non vide.");
  });

  // Test case 9: Email is null
  test(`devrait retourner invalide si l'email est null`, () => {
    const result = validateEmail(null);
    expect(result.isValid).toBe(false);
    expect(result.message).toBe("L'email doit être une chaîne de caractères non vide.");
  });

  // Test case 10: Email is undefined
  test(`devrait retourner invalide si l'email est undefined`, () => {
    const result = validateEmail(undefined);
    expect(result.isValid).toBe(false);
    expect(result.message).toBe("L'email doit être une chaîne de caractères non vide.");
  });
});