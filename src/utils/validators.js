const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value = '') {
  return EMAIL_REGEX.test(value.trim());
}

export function validateTutorRegistration(form) {
  const errors = {};

  if (!form.fullName.trim() || form.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  if (!isValidEmail(form.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!form.password || form.password.length < 8) {
    errors.password = 'Create a password with at least 8 characters.';
  }
  if (!form.city.trim()) {
    errors.city = 'City and locality are required.';
  }
  if (!form.qualification.trim()) {
    errors.qualification = 'Please select your highest qualification.';
  }
  if (!form.subjects.trim()) {
    errors.subjects = 'Enter at least one subject (comma separated).';
  }
  if (!form.experience.trim()) {
    errors.experience = 'Please select your teaching experience.';
  }
  if (!form.teachingMode) {
    errors.teachingMode = 'Please choose your preferred teaching mode.';
  }

  return errors;
}

export function validateLoginForm(form) {
  const errors = {};
  if (!form.email.trim() || !isValidEmail(form.email)) {
    errors.email = 'Enter a valid registered email address.';
  }
  if (!form.password || form.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }
  return errors;
}

export function validateContactForm(form) {
  const errors = {};
  if (!form.name.trim() || form.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!isValidEmail(form.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!form.topic) {
    errors.topic = 'Please choose an inquiry topic.';
  }
  if (!form.message.trim() || form.message.trim().length < 15) {
    errors.message = 'Please share a brief message (at least 15 characters).';
  }
  return errors;
}
