import mongoose from 'mongoose';
import { User } from './models/user.model.js';
import { Company } from './models/company.model.js';
import { Job } from './models/job.model.js';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const seedDatabase = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✓ Connected to MongoDB');

        // Create a recruiter user first
        const recruiters = await User.create([
            {
                fullname: "John Tech",
                email: "recruiter1@company.com",
                phoneNumber: "9876543210",
                password: await bcrypt.hash('password123', 10),
                role: "recruiter",
                isVerified: true
            },
            {
                fullname: "Sarah Smith",
                email: "recruiter2@company.com",
                phoneNumber: "9876543211",
                password: await bcrypt.hash('password123', 10),
                role: "recruiter",
                isVerified: true
            },
            {
                fullname: "Mike Johnson",
                email: "recruiter3@company.com",
                phoneNumber: "9876543212",
                password: await bcrypt.hash('password123', 10),
                role: "recruiter",
                isVerified: true
            }
        ]);

        console.log(`✓ Created ${recruiters.length} recruiter users`);

        // Create sample companies
        const companies = await Company.create([
            {
                name: "Tech Innovations Inc",
                description: "Building cutting-edge technology solutions",
                website: "https://techinnovations.com",
                location: "San Francisco, CA",
                logo: "https://via.placeholder.com/150?text=TechInnovations",
                userId: recruiters[0]._id
            },
            {
                name: "Digital Solutions Ltd",
                description: "Enterprise software development company",
                website: "https://digitalsolutions.com",
                location: "New York, NY",
                logo: "https://via.placeholder.com/150?text=DigitalSolutions",
                userId: recruiters[1]._id
            },
            {
                name: "Cloud Tech Services",
                description: "Cloud infrastructure and DevOps solutions",
                website: "https://cloudtech.com",
                location: "Seattle, WA",
                logo: "https://via.placeholder.com/150?text=CloudTech",
                userId: recruiters[2]._id
            }
        ]);

        console.log(`✓ Created ${companies.length} companies`);

        // Create sample jobs
        const jobs = await Job.create([
            {
                title: "Frontend Developer",
                description: "Build responsive web applications using React and modern JavaScript",
                requirements: ["React", "JavaScript", "CSS", "HTML"],
                salary: 80000,
                location: "San Francisco, CA",
                jobType: "Full-time",
                experienceLevel: 2,
                position: 5,
                company: companies[0]._id,
                created_by: recruiters[0]._id
            },
            {
                title: "Backend Developer",
                description: "Develop scalable Node.js and Express applications",
                requirements: ["Node.js", "Express", "MongoDB", "JavaScript"],
                salary: 90000,
                location: "San Francisco, CA",
                jobType: "Full-time",
                experienceLevel: 3,
                position: 3,
                company: companies[0]._id,
                created_by: recruiters[0]._id
            },
            {
                title: "Full Stack Developer",
                description: "Work on both frontend and backend with modern tech stack",
                requirements: ["React", "Node.js", "MongoDB", "JavaScript", "Git"],
                salary: 100000,
                location: "New York, NY",
                jobType: "Full-time",
                experienceLevel: 3,
                position: 2,
                company: companies[1]._id,
                created_by: recruiters[1]._id
            },
            {
                title: "DevOps Engineer",
                description: "Manage cloud infrastructure and deployment pipelines",
                requirements: ["Docker", "Kubernetes", "AWS", "CI/CD", "Linux"],
                salary: 110000,
                location: "Seattle, WA",
                jobType: "Full-time",
                experienceLevel: 4,
                position: 2,
                company: companies[2]._id,
                created_by: recruiters[2]._id
            },
            {
                title: "Data Scientist",
                description: "Analyze data and build machine learning models",
                requirements: ["Python", "Machine Learning", "SQL", "TensorFlow"],
                salary: 120000,
                location: "San Francisco, CA",
                jobType: "Full-time",
                experienceLevel: 3,
                position: 1,
                company: companies[0]._id,
                created_by: recruiters[0]._id
            },
            {
                title: "UI/UX Designer",
                description: "Design beautiful user interfaces and experiences",
                requirements: ["Figma", "UI Design", "UX Research", "Prototyping"],
                salary: 75000,
                location: "New York, NY",
                jobType: "Full-time",
                experienceLevel: 2,
                position: 3,
                company: companies[1]._id,
                created_by: recruiters[1]._id
            },
            {
                title: "QA Engineer",
                description: "Test and ensure quality of software applications",
                requirements: ["Jest", "Selenium", "Testing", "QA Automation"],
                salary: 70000,
                location: "Seattle, WA",
                jobType: "Full-time",
                experienceLevel: 2,
                position: 4,
                company: companies[2]._id,
                created_by: recruiters[2]._id
            },
            {
                title: "Solution Architect",
                description: "Design enterprise solutions for clients",
                requirements: ["System Design", "Cloud Architecture", "Leadership"],
                salary: 140000,
                location: "San Francisco, CA",
                jobType: "Full-time",
                experienceLevel: 8,
                position: 1,
                company: companies[0]._id,
                created_by: recruiters[0]._id
            }
        ]);

        console.log(`✓ Created ${jobs.length} jobs`);
        console.log('✓ Database seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('✗ Seeding error:', error.message);
        process.exit(1);
    }
};

seedDatabase();
