const skillsDB = [
  'react', 'node', 'javascript', 'python',
  'java', 'html', 'css', 'mongodb'
];

exports.extractSkills = (text) => {
  text = text.toLowerCase();

  const skills = skillsDB.filter(skill => text.includes(skill));

  let role = "Software Developer";

  const isFrontend =
    skills.includes('react') ||
    (skills.includes('html') && skills.includes('css'));

  const isBackend =
    skills.includes('node') ||
    skills.includes('java') ||
    skills.includes('python');

  if (isFrontend && isBackend) {
    role = "Full Stack Developer";
  } else if (isFrontend) {
    role = "Frontend Developer";
  } else if (isBackend) {
    role = "Backend Developer";
  }

  return { skills, role };
};