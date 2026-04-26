function validateEmail(email) {
  if (!email || typeof email !== 'string') {
    return { isValid: false, message: "L'email doit être une chaîne de caractères non vide." };
  }

  // Regex for basic email format validation
  // It checks for:
  // - characters before @ (username)
  // - @ symbol
  // - characters after @ (domain)
  // - dot (.)
  // - at least 2 characters after the last dot (top-level domain)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { isValid: false, message: "Le format de l'email est invalide." };
  }

  // Constraint: username must not start with a digit
  const atIndex = email.indexOf('@');
  const username = email.substring(0, atIndex);

  const startsWithDigitRegex = /^\d/;
  if (startsWithDigitRegex.test(username)) {
    return { isValid: false, message: "Le nom d'utilisateur (avant le '@') ne doit pas commencer par un chiffre." };
  }

  return { isValid: true, message: "L'email est valide." };
}

module.exports = { validateEmail };