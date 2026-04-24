const identityConfig = {
  // Replace these defaults directly here or override them with environment variables.
  fullName: process.env.IDENTITY_FULL_NAME || "Your Full Name",
  dateOfBirth: process.env.IDENTITY_DOB || "17-09-1999",
  emailId: process.env.IDENTITY_EMAIL || "your.college.email@example.edu",
  collegeRollNumber: process.env.IDENTITY_ROLL_NUMBER || "YOUR_ROLL_NUMBER",
};

function normaliseDateOfBirth(input) {
  const trimmed = String(input || "").trim();

  if (/^\d{8}$/.test(trimmed)) {
    return trimmed;
  }

  if (/^\d{2}[-/]\d{2}[-/]\d{4}$/.test(trimmed)) {
    const [day, month, year] = trimmed.split(/[-/]/);
    return `${day}${month}${year}`;
  }

  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    const [year, month, day] = trimmed.split("-");
    return `${day}${month}${year}`;
  }

  const digitsOnly = trimmed.replace(/\D/g, "");

  return digitsOnly.length >= 8 ? digitsOnly.slice(0, 8) : "01011970";
}

function buildUserId(fullName, dateOfBirth) {
  const compactName = String(fullName || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "");

  return `${compactName}_${normaliseDateOfBirth(dateOfBirth)}`;
}

function getChallengeIdentity() {
  return {
    user_id: buildUserId(identityConfig.fullName, identityConfig.dateOfBirth),
    email_id: identityConfig.emailId,
    college_roll_number: identityConfig.collegeRollNumber,
  };
}

module.exports = {
  identityConfig,
  normaliseDateOfBirth,
  buildUserId,
  getChallengeIdentity,
};

