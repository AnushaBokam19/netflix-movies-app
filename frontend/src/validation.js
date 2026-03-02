/**
 * Password: min 8 length, at least one uppercase, one symbol.
 */
export function validatePassword(password) {
  if (!password || password.length < 8) {
    return 'Password must be at least 8 characters';
  }
  if (!/[A-Z]/.test(password)) {
    return 'Password must contain at least one uppercase letter';
  }
  if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) {
    return 'Password must contain at least one symbol';
  }
  return null;
}

export function validateSignup({ username, email, phone_no, password, confirmPassword }) {
  const errors = {};
  if (!username?.trim()) errors.username = 'Username is required';
  if (!email?.trim()) errors.email = 'Email is required';
  if (!phone_no?.trim()) errors.phone_no = 'Phone number is required';
  if (!password) errors.password = 'Password is required';
  else {
    const pErr = validatePassword(password);
    if (pErr) errors.password = pErr;
  }
  if (password !== confirmPassword) {
    errors.confirmPassword = 'Password and confirm password must match';
  }
  return Object.keys(errors).length ? errors : null;
}

export function validateLogin({ username, email, password }) {
  const errors = {};
  if (!username?.trim()) errors.username = 'Username is required';
  if (!email?.trim()) errors.email = 'Email is required';
  if (!password) errors.password = 'Password is required';
  return Object.keys(errors).length ? errors : null;
}
