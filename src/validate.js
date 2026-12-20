const FIELDS = ['name', 'email', 'phone', 'group'];
const GROUPS = ['family', 'friends', 'work'];

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim() !== '';
}

const checks = {
  name(value) {
    return isNonEmptyString(value) ? null : 'name must be a non-empty string';
  },
  email(value) {
    return typeof value === 'string' && value.includes('@')
      ? null
      : 'email must be a string containing "@"';
  },
  phone(value) {
    return isNonEmptyString(value) ? null : 'phone must be a non-empty string';
  },
  group(value) {
    return GROUPS.includes(value)
      ? null
      : `group must be one of: ${GROUPS.join(', ')}`;
  },
};

function validateContact(body, partial = false) {
  const errors = [];
  const data = {};

  for (const field of FIELDS) {
    const value = body[field];

    if (value === undefined) {
      if (!partial) {
        errors.push(`${field} is required`);
      }
      continue;
    }

    const error = checks[field](value);
    if (error) {
      errors.push(error);
    } else {
      data[field] = typeof value === 'string' ? value.trim() : value;
    }
  }

  return { errors, data };
}

module.exports = { validateContact };