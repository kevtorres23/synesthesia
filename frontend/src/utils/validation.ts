// Form checks for the auth screens. Each one returns the message to show,
// or undefined when the value is valid.
// These only give quick feedback: the server has the final say.

export const MIN_PASSWORD_LENGTH = 8;

// Loose on purpose: "something@something.something". Only a confirmation email
// can prove an address is real, and strict patterns reject valid ones.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateName(name: string) {
  return name.trim() ? undefined : "Enter your name";
}

export function validateEmail(email: string) {
  return EMAIL_PATTERN.test(email.trim()) ? undefined : "Enter a valid email address";
}

/** For Sign Up, where the password has to follow our rules. */
export function validateNewPassword(password: string) {
  return password.length >= MIN_PASSWORD_LENGTH
    ? undefined
    : `Use at least ${MIN_PASSWORD_LENGTH} characters`;
}

/** For Log In: only the server knows if an existing password is right. */
export function validateRequiredPassword(password: string) {
  return password ? undefined : "Enter your password";
}

/** For fields that only need to be filled in, e.g. "Enter your city". */
export function validateRequired(value: string, message: string) {
  return value.trim() ? undefined : message;
}

// Loose on purpose, like the email check: formats change between countries, so
// this only looks for 7 to 15 digits (15 is the international maximum).
export function validatePhone(phone: string) {
  const digitCount = phone.replace(/\D/g, "").length;
  const hasOnlyPhoneCharacters = /^[\d\s()+.-]+$/.test(phone.trim());
  return hasOnlyPhoneCharacters && digitCount >= 7 && digitCount <= 15
    ? undefined
    : "Enter a valid phone number";
}
