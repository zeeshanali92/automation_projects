export async function getTestData(jobTitle: string): Promise<string> {
  return `Job Description for ${jobTitle}:
We are looking for a skilled professional to join our team. Responsibilities include designing, developing, and maintaining software applications. Requirements: 3-6 years of experience, proficiency in modern web technologies, and strong communication skills.`;
}
