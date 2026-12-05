export const MIN_PASSWORD_LENGTH = 8;

/**
 * Validación en cliente coherente con el mínimo por defecto de Supabase.
 * El servidor sigue siendo la autoridad sobre la política de contraseñas.
 */
export function validatePassword(password: string, confirmation: string): string | null {
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `La contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres.`;
  }
  if (password !== confirmation) {
    return "Las contraseñas no coinciden.";
  }
  return null;
}
