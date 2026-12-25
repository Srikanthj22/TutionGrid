const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[6-9]\d{9}$/;

export function normalizeIndianPhone(value = '') {
  const digits = value.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  return digits;
}

export function isValidEmail(value = '') {
  return EMAIL_REGEX.test(value.trim());
}

export function isValidPhone(value = '') {
  return PHONE_REGEX.test(normalizeIndianPhone(value));
}

export function validateTutorRegistration(form) {
  const errors = {};

  if (!form.fullName.trim() || form.fullName.trim().length < 3) {
    errors.fullName = 'Please enter your full name (at least 3 characters).';
  }
  if (!isValidEmail(form.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!form.password || form.password.length < 8) {
    errors.password = 'Create a password with at least 8 characters.';
  }
  if (!isValidPhone(form.mobile)) {
    errors.mobile = 'Enter a valid 10-digit mobile number.';
  }
  if (!isValidPhone(form.whatsapp)) {
    errors.whatsapp = 'Enter a valid 10-digit WhatsApp number.';
  }
  if (!form.city.trim()) {
    errors.city = 'City and locality are required.';
  }
  if (!form.qualification.trim()) {
    errors.qualification = 'Please select or enter your highest qualification.';
  }
  if (!form.subjects.trim()) {
    errors.subjects = 'List at least one subject you can teach.';
  }
  if (!form.classes || form.classes.length === 0) {
    errors.classes = 'Select at least one class or academic level.';
  }
  if (!form.experience.trim()) {
    errors.experience = 'Please select your teaching experience.';
  }
  if (!form.teachingMode) {
    errors.teachingMode = 'Please choose your preferred teaching mode.';
  }
  if (!form.expectedFee.trim()) {
    errors.expectedFee = 'Please enter your expected fee range.';
  }
  if (!form.bio.trim() || form.bio.trim().length < 25) {
    errors.bio = 'Write a short introduction (at least 25 characters) about your teaching style.';
  }

  return errors;
}

export function validateLoginForm(form) {
  const errors = {};
  const identifier = form.identifier.trim();

  if (!identifier) {
    errors.identifier = 'Enter your registered email or mobile number.';
  } else if (identifier.includes('@')) {
    if (!isValidEmail(identifier)) {
      errors.identifier = 'That email address does not look valid.';
    }
  } else if (!isValidPhone(identifier)) {
    errors.identifier = 'Enter a valid email address or 10-digit mobile number.';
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
