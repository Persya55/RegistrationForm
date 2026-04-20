export const validateName = (name: string): boolean => {
  return name.trim().length >= 3 && /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(name);
};

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): boolean => {
  // Al menos 8 caracteres, al menos una letra y un número
  return password.length >= 8 && /[A-Za-z]/.test(password) && /\d/.test(password);
};

export const checkPasswordStrength = (password: string): 'N/A' | 'Débil' | 'Media' | 'Fuerte' => {
  if (password.length === 0) return 'N/A';
  
  let score = 0;
  if (password.length >= 6) score += 1;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password)) score += 1; // Al menos una mayúscula
  if (/\d/.test(password)) score += 1; // Al menos un número
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score += 1; // Un carácter especial

  if (score <= 2) return 'Débil';
  if (score <= 4) return 'Media';
  return 'Fuerte';
};

export const validatePhone = (phone: string): boolean => {
  // Solo dígitos, al menos 9 de longitud (Típico formato móvil general)
  return /^\d{9,}$/.test(phone);
};
