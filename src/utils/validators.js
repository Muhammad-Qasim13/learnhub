// Reusable form validation helpers

export const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const passwordStrength = (password) => {
  let score = 0;
  if (!password) return { score: 0, label: "Too short", color: "#ef4444" };
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  const levels = [
    { label: "Very weak", color: "#ef4444" },
    { label: "Weak", color: "#f59e0b" },
    { label: "Fair", color: "#f59e0b" },
    { label: "Good", color: "#0ea5e9" },
    { label: "Strong", color: "#10b981" },
    { label: "Very strong", color: "#10b981" },
  ];
  const level = levels[Math.min(score, levels.length - 1)];
  return { score, ...level };
};

export const validateLoginForm = ({ email, password }) => {
  const errors = {};
  if (!email) errors.email = "Email is required.";
  else if (!isValidEmail(email)) errors.email = "Enter a valid email address.";
  if (!password) errors.password = "Password is required.";
  return errors;
};

export const validateRegisterForm = ({ name, email, password, confirmPassword, agree }) => {
  const errors = {};
  if (!name || name.trim().length < 2) errors.name = "Enter your full name.";
  if (!email) errors.email = "Email is required.";
  else if (!isValidEmail(email)) errors.email = "Enter a valid email address.";
  if (!password) errors.password = "Password is required.";
  else if (password.length < 8) errors.password = "Password must be at least 8 characters.";
  if (confirmPassword !== password) errors.confirmPassword = "Passwords do not match.";
  if (!agree) errors.agree = "You must accept the terms to continue.";
  return errors;
};

export const validateContactForm = ({ name, email, subject, message }) => {
  const errors = {};
  if (!name || name.trim().length < 2) errors.name = "Enter your full name.";
  if (!email) errors.email = "Email is required.";
  else if (!isValidEmail(email)) errors.email = "Enter a valid email address.";
  if (!subject) errors.subject = "Please choose a subject.";
  if (!message || message.trim().length < 10) errors.message = "Message should be at least 10 characters.";
  return errors;
};

export const validateProfileForm = ({ name, email }) => {
  const errors = {};
  if (!name || name.trim().length < 2) errors.name = "Enter your full name.";
  if (!email) errors.email = "Email is required.";
  else if (!isValidEmail(email)) errors.email = "Enter a valid email address.";
  return errors;
};
