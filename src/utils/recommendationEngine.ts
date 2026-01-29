export interface StudentInput {
  name?: string;
  cgpa: number;
  mathScore: number;
  programmingScore: number;
  coreSubjectScore: number;
  skillLevel: 'beginner' | 'intermediate' | 'advanced';
  interests: string[];
  hasInternship: boolean;
  projectCount: number;
  careerPreference?: string;
}

export interface CareerRecommendation {
  domain: string;
  confidence: number;
  description: string;
  icon: string;
  courses: Course[];
  skills: Skill[];
  reasoning: string;
}

export interface Course {
  name: string;
  provider: string;
  level: string;
  duration: string;
  relevance: number;
}

export interface Skill {
  name: string;
  priority: 'high' | 'medium' | 'low';
  currentLevel: string;
  targetLevel: string;
}

const careerDomains = {
  'AI & Machine Learning': {
    description: 'Build intelligent systems that can learn and make decisions',
    icon: '🤖',
    requiredStrengths: ['programming', 'math'],
    courses: [
      { name: 'Machine Learning Specialization', provider: 'Stanford Online', level: 'Intermediate', duration: '3 months', relevance: 95 },
      { name: 'Deep Learning with TensorFlow', provider: 'Coursera', level: 'Advanced', duration: '4 months', relevance: 90 },
      { name: 'Natural Language Processing', provider: 'Hugging Face', level: 'Intermediate', duration: '2 months', relevance: 85 },
      { name: 'Computer Vision Fundamentals', provider: 'OpenCV', level: 'Intermediate', duration: '2 months', relevance: 82 },
      { name: 'MLOps Engineering', provider: 'Google Cloud', level: 'Advanced', duration: '3 months', relevance: 78 },
    ],
    skills: [
      { name: 'Python Programming', priority: 'high' as const },
      { name: 'TensorFlow/PyTorch', priority: 'high' as const },
      { name: 'Linear Algebra', priority: 'high' as const },
      { name: 'Statistics & Probability', priority: 'medium' as const },
      { name: 'Data Preprocessing', priority: 'medium' as const },
    ],
  },
  'Data Science & Analytics': {
    description: 'Extract insights from data to drive business decisions',
    icon: '📊',
    requiredStrengths: ['math', 'programming'],
    courses: [
      { name: 'Data Science Professional Certificate', provider: 'IBM', level: 'Beginner', duration: '4 months', relevance: 92 },
      { name: 'Applied Data Science with Python', provider: 'University of Michigan', level: 'Intermediate', duration: '5 months', relevance: 88 },
      { name: 'SQL for Data Analysis', provider: 'DataCamp', level: 'Beginner', duration: '1 month', relevance: 85 },
      { name: 'Tableau Visualization', provider: 'Tableau', level: 'Intermediate', duration: '2 months', relevance: 80 },
      { name: 'Big Data with Spark', provider: 'Databricks', level: 'Advanced', duration: '3 months', relevance: 75 },
    ],
    skills: [
      { name: 'Python/R Programming', priority: 'high' as const },
      { name: 'SQL & Databases', priority: 'high' as const },
      { name: 'Data Visualization', priority: 'high' as const },
      { name: 'Statistical Analysis', priority: 'medium' as const },
      { name: 'Business Intelligence', priority: 'medium' as const },
    ],
  },
  'Robotics & Automation': {
    description: 'Design and build autonomous systems and robots',
    icon: '🦾',
    requiredStrengths: ['core', 'programming'],
    courses: [
      { name: 'Robotics Specialization', provider: 'University of Pennsylvania', level: 'Intermediate', duration: '6 months', relevance: 94 },
      { name: 'ROS2 for Beginners', provider: 'The Construct', level: 'Beginner', duration: '2 months', relevance: 90 },
      { name: 'Embedded Systems Design', provider: 'University of Colorado', level: 'Intermediate', duration: '3 months', relevance: 85 },
      { name: 'Control Systems Engineering', provider: 'MIT OpenCourseWare', level: 'Advanced', duration: '4 months', relevance: 82 },
      { name: 'Industrial Automation', provider: 'Siemens', level: 'Intermediate', duration: '3 months', relevance: 78 },
    ],
    skills: [
      { name: 'C++/Python', priority: 'high' as const },
      { name: 'ROS/ROS2', priority: 'high' as const },
      { name: 'Embedded Programming', priority: 'high' as const },
      { name: 'Control Theory', priority: 'medium' as const },
      { name: 'CAD/Simulation', priority: 'medium' as const },
    ],
  },
  'Software Engineering': {
    description: 'Build scalable applications and systems',
    icon: '💻',
    requiredStrengths: ['programming'],
    courses: [
      { name: 'Full Stack Web Development', provider: 'Meta', level: 'Intermediate', duration: '4 months', relevance: 93 },
      { name: 'System Design Interview', provider: 'Educative', level: 'Advanced', duration: '2 months', relevance: 88 },
      { name: 'Cloud Architecture with AWS', provider: 'Amazon', level: 'Intermediate', duration: '3 months', relevance: 85 },
      { name: 'DevOps Engineering', provider: 'LinkedIn Learning', level: 'Intermediate', duration: '3 months', relevance: 82 },
      { name: 'Microservices Architecture', provider: 'Udemy', level: 'Advanced', duration: '2 months', relevance: 78 },
    ],
    skills: [
      { name: 'JavaScript/TypeScript', priority: 'high' as const },
      { name: 'System Design', priority: 'high' as const },
      { name: 'Cloud Platforms', priority: 'high' as const },
      { name: 'Git & CI/CD', priority: 'medium' as const },
      { name: 'Databases', priority: 'medium' as const },
    ],
  },
  'Core Engineering': {
    description: 'Apply engineering principles to solve real-world problems',
    icon: '⚙️',
    requiredStrengths: ['core', 'math'],
    courses: [
      { name: 'Advanced Engineering Mathematics', provider: 'MIT OpenCourseWare', level: 'Advanced', duration: '4 months', relevance: 90 },
      { name: 'Finite Element Analysis', provider: 'ANSYS', level: 'Intermediate', duration: '3 months', relevance: 88 },
      { name: 'Product Design & Development', provider: 'Stanford', level: 'Intermediate', duration: '3 months', relevance: 85 },
      { name: 'Six Sigma Green Belt', provider: 'ASQ', level: 'Intermediate', duration: '2 months', relevance: 80 },
      { name: 'Project Management Professional', provider: 'PMI', level: 'Advanced', duration: '3 months', relevance: 75 },
    ],
    skills: [
      { name: 'CAD/CAM Software', priority: 'high' as const },
      { name: 'Technical Analysis', priority: 'high' as const },
      { name: 'Project Management', priority: 'medium' as const },
      { name: 'Quality Control', priority: 'medium' as const },
      { name: 'Technical Documentation', priority: 'low' as const },
    ],
  },
  'Management & Consulting': {
    description: 'Lead teams and drive organizational success',
    icon: '📈',
    requiredStrengths: [],
    courses: [
      { name: 'Business Strategy Specialization', provider: 'Wharton', level: 'Intermediate', duration: '4 months', relevance: 92 },
      { name: 'Product Management Certificate', provider: 'Google', level: 'Beginner', duration: '3 months', relevance: 88 },
      { name: 'Financial Analysis & Valuation', provider: 'Columbia', level: 'Intermediate', duration: '3 months', relevance: 85 },
      { name: 'Leadership & Management', provider: 'HBS Online', level: 'Intermediate', duration: '2 months', relevance: 82 },
      { name: 'Data-Driven Decision Making', provider: 'Duke', level: 'Beginner', duration: '2 months', relevance: 78 },
    ],
    skills: [
      { name: 'Strategic Thinking', priority: 'high' as const },
      { name: 'Communication', priority: 'high' as const },
      { name: 'Data Analysis', priority: 'medium' as const },
      { name: 'Financial Modeling', priority: 'medium' as const },
      { name: 'Presentation Skills', priority: 'medium' as const },
    ],
  },
};

function calculateDomainScore(input: StudentInput, domain: keyof typeof careerDomains): number {
  let score = 50; // Base score
  const domainConfig = careerDomains[domain];
  
  // CGPA influence (0-15 points)
  score += (input.cgpa / 10) * 15;
  
  // Subject strengths (0-25 points)
  const mathWeight = domainConfig.requiredStrengths.includes('math') ? 1.5 : 0.5;
  const progWeight = domainConfig.requiredStrengths.includes('programming') ? 1.5 : 0.5;
  const coreWeight = domainConfig.requiredStrengths.includes('core') ? 1.5 : 0.5;
  
  score += (input.mathScore / 100) * 10 * mathWeight;
  score += (input.programmingScore / 100) * 10 * progWeight;
  score += (input.coreSubjectScore / 100) * 5 * coreWeight;
  
  // Skill level (0-10 points)
  const skillMultiplier = input.skillLevel === 'advanced' ? 1 : input.skillLevel === 'intermediate' ? 0.7 : 0.4;
  score += 10 * skillMultiplier;
  
  // Interest alignment (0-15 points)
  const interestMap: Record<string, string[]> = {
    'AI & Machine Learning': ['AI', 'Machine Learning', 'Data Science'],
    'Data Science & Analytics': ['Data Science', 'Analytics', 'AI'],
    'Robotics & Automation': ['Robotics', 'Automation', 'IoT'],
    'Software Engineering': ['Software Development', 'Web Development', 'Mobile Development'],
    'Core Engineering': ['Core Engineering', 'Manufacturing', 'Design'],
    'Management & Consulting': ['Management', 'Consulting', 'Business'],
  };
  
  const relevantInterests = interestMap[domain] || [];
  const matchingInterests = input.interests.filter(i => 
    relevantInterests.some(ri => i.toLowerCase().includes(ri.toLowerCase()))
  );
  score += matchingInterests.length * 5;
  
  // Experience bonus (0-10 points)
  if (input.hasInternship) score += 5;
  score += Math.min(input.projectCount * 2, 5);
  
  // Career preference alignment
  if (input.careerPreference) {
    const prefLower = input.careerPreference.toLowerCase();
    if (domain.toLowerCase().includes(prefLower) || prefLower.includes(domain.toLowerCase())) {
      score += 10;
    }
  }
  
  return Math.min(Math.max(score, 0), 100);
}

export function generateRecommendations(input: StudentInput): CareerRecommendation[] {
  const scores: { domain: keyof typeof careerDomains; score: number }[] = [];
  
  for (const domain of Object.keys(careerDomains) as (keyof typeof careerDomains)[]) {
    scores.push({
      domain,
      score: calculateDomainScore(input, domain),
    });
  }
  
  // Sort by score and take top 3
  scores.sort((a, b) => b.score - a.score);
  const topDomains = scores.slice(0, 3);
  
  const skillLevelMap: Record<string, string> = {
    beginner: 'Beginner',
    intermediate: 'Intermediate',
    advanced: 'Advanced',
  };
  
  const targetLevelMap: Record<string, string> = {
    beginner: 'Intermediate',
    intermediate: 'Advanced',
    advanced: 'Expert',
  };
  
  return topDomains.map(({ domain, score }) => {
    const config = careerDomains[domain];
    
    // Generate reasoning
    const reasons: string[] = [];
    
    if (input.programmingScore > 70 && config.requiredStrengths.includes('programming')) {
      reasons.push('Your strong programming skills align well with this field');
    }
    if (input.mathScore > 70 && config.requiredStrengths.includes('math')) {
      reasons.push('Your mathematical aptitude is a significant advantage');
    }
    if (input.coreSubjectScore > 70 && config.requiredStrengths.includes('core')) {
      reasons.push('Your core engineering knowledge provides a solid foundation');
    }
    if (input.hasInternship || input.projectCount > 2) {
      reasons.push('Your practical experience will help you transition smoothly');
    }
    if (input.interests.some(i => domain.toLowerCase().includes(i.toLowerCase()))) {
      reasons.push('This aligns with your expressed interests');
    }
    if (reasons.length === 0) {
      reasons.push('This field offers diverse opportunities matching your profile');
    }
    
    return {
      domain,
      confidence: Math.round(score),
      description: config.description,
      icon: config.icon,
      courses: config.courses.slice(0, 5),
      skills: config.skills.map(s => ({
        ...s,
        currentLevel: skillLevelMap[input.skillLevel],
        targetLevel: targetLevelMap[input.skillLevel],
      })),
      reasoning: reasons.join('. ') + '.',
    };
  });
}
