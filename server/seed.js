require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('./models/Admin');
const Skill = require('./models/Skill');
const Project = require('./models/Project');
const Achievement = require('./models/Achievement');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio';

const skills = [
  { name: 'React', category: 'Frontend', percentage: 95, color: '#61dafb' },
  { name: 'Next.js', category: 'Frontend', percentage: 90, color: '#000000' },
  { name: 'TypeScript', category: 'Frontend', percentage: 85, color: '#3178c6' },
  { name: 'CSS/SCSS', category: 'Frontend', percentage: 90, color: '#264de4' },
  { name: 'Node.js', category: 'Backend', percentage: 90, color: '#339933' },
  { name: 'Express', category: 'Backend', percentage: 85, color: '#000000' },
  { name: 'Python', category: 'Backend', percentage: 80, color: '#3776ab' },
  { name: 'MongoDB', category: 'Database', percentage: 85, color: '#47a248' },
  { name: 'PostgreSQL', category: 'Database', percentage: 75, color: '#336791' },
  { name: 'Firebase', category: 'Database', percentage: 80, color: '#ffca28' },
  { name: 'Docker', category: 'DevOps', percentage: 75, color: '#2496ed' },
  { name: 'AWS', category: 'DevOps', percentage: 70, color: '#ff9900' }
];

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-featured e-commerce platform with cart management, payment integration, and admin dashboard. Built with React, Node.js, and MongoDB.',
    techStack: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    githubLink: 'https://github.com',
    liveLink: 'https://example.com',
    featured: true
  },
  {
    title: 'Social Media App',
    description: 'Real-time social media application with posts, comments, likes, and messaging features.',
    techStack: ['Next.js', 'Socket.io', 'PostgreSQL', 'Tailwind'],
    githubLink: 'https://github.com',
    featured: true
  },
  {
    title: 'Task Management System',
    description: 'Collaborative task management tool with drag-and-drop kanban boards and team collaboration.',
    techStack: ['React', 'Node.js', 'MongoDB', 'Redux'],
    githubLink: 'https://github.com',
    liveLink: 'https://example.com',
    featured: true
  },
  {
    title: 'Portfolio Website',
    description: 'Personal portfolio website showcasing projects and skills with modern design.',
    techStack: ['Next.js', 'Framer Motion', 'CSS Modules'],
    githubLink: 'https://github.com',
    liveLink: 'https://example.com'
  },
  {
    title: 'Weather Dashboard',
    description: 'Weather application with location-based forecasts and interactive maps.',
    techStack: ['React', 'OpenWeather API', 'Leaflet'],
    githubLink: 'https://github.com',
    liveLink: 'https://example.com'
  },
  {
    title: 'Blog Platform',
    description: 'Content management system for blogging with rich text editor and SEO optimization.',
    techStack: ['Next.js', 'MongoDB', 'NextAuth', 'Tailwind'],
    githubLink: 'https://github.com',
    liveLink: 'https://example.com'
  }
];

const achievements = [
  {
    title: 'AWS Solutions Architect Certified',
    description: 'Professional certification in designing distributed systems on AWS.',
    icon: '🏆',
    year: 2024,
    category: 'Certification'
  },
  {
    title: 'Best Developer Award',
    description: 'Recognized as the best developer at TechConf 2023.',
    icon: '🥇',
    year: 2023,
    category: 'Award'
  },
  {
    title: 'Open Source Contributor',
    description: 'Contributed to multiple open source projects with 500+ commits.',
    icon: '💻',
    year: 2023,
    category: 'Recognition'
  },
  {
    title: '1M+ App Downloads',
    description: 'Mobile app reached over 1 million downloads on both platforms.',
    icon: '📱',
    year: 2022,
    category: 'Milestone'
  }
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Admin.deleteMany({});
    await Skill.deleteMany({});
    await Project.deleteMany({});
    await Achievement.deleteMany({});
    console.log('Cleared existing data');

    // Create admin
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);
    
    const admin = await Admin.create({
      name: 'Admin',
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'admin'
    });
    console.log('Created admin:', admin.email);

    // Create skills
    const createdSkills = await Skill.insertMany(skills);
    console.log(`Created ${createdSkills.length} skills`);

    // Create projects
    const createdProjects = await Project.insertMany(projects);
    console.log(`Created ${createdProjects.length} projects`);

    // Create achievements
    const createdAchievements = await Achievement.insertMany(achievements);
    console.log(`Created ${createdAchievements.length} achievements`);

    console.log('\n✅ Seed completed successfully!');
    console.log('\n📧 Admin Login Credentials:');
    console.log('   Email: admin@example.com');
    console.log('   Password: admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

seed();
