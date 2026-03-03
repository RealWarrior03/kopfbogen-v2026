export function validateEmail(email) {
  if (!email) return true;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validateRequired(value, fieldName) {
  if (!value || value.trim() === '') {
    return `${fieldName} ist erforderlich`;
  }
  return null;
}

export function validateMaxLength(value, maxLength, fieldName) {
  if (value && value.length > maxLength) {
    return `${fieldName} darf maximal ${maxLength} Zeichen lang sein`;
  }
  return null;
}
