export const validateEmail = (email) => {
  if (!email) return 'Email is required';
  if (!/^\S+@\S+\.\S+$/.test(email)) return 'Invalid email address';
  return null;
};

export const validatePassword = (password) => {
  if (!password) return 'Password is required';
  if (password.length < 6) return 'Password must be at least 6 characters';
  return null;
};

export const validateName = (name) => {
  if (!name || !name.trim()) return 'Name is required';
  if (name.trim().length < 2) return 'Name must be at least 2 characters';
  if (name.trim().length > 50) return 'Name cannot exceed 50 characters';
  return null;
};

export const validateAmount = (amount) => {
  const num = parseFloat(amount);
  if (!amount && amount !== 0) return 'Amount is required';
  if (isNaN(num)) return 'Must be a valid number';
  if (num <= 0) return 'Amount must be positive';
  if (num > 999999999) return 'Amount too large';
  return null;
};

export const validateRequired = (value, field) => {
  if (!value || (typeof value === 'string' && !value.trim())) return `${field} is required`;
  return null;
};

export const validateDate = (date) => {
  if (!date) return null;
  const d = new Date(date);
  if (isNaN(d.getTime())) return 'Invalid date';
  return null;
};
