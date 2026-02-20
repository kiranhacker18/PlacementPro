const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Student = require('./models/Student');
const TPO = require('./models/TPO');
const Alumni = require('./models/Alumni');

dotenv.config({ path: './.env' });

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to DB for Seeding');

        // Clear old data
        await User.deleteMany();
        await Student.deleteMany();
        await TPO.deleteMany();
        await Alumni.deleteMany();

        // Create a TPO
        const tpoUser = await User.create({ name: 'Admin TPO', email: 'tpo@college.edu', password: 'password123', role: 'TPO' });
        await TPO.create({ user: tpoUser._id, employeeId: 'EMP-TPO-001', department: 'Placements', designation: 'Head Placement Officer' });

        // Create a Student
        const studentUser = await User.create({ name: 'Shravan Student', email: 'student@college.edu', password: 'password123', role: 'Student' });
        await Student.create({
            user: studentUser._id, rollNumber: 'CS2020241', branch: 'CSE', graduationYear: 2024, cgpa: 8.9, backlogs: 0,
            skills: ['React', 'Node.js', 'MongoDB', 'Python'], profileCompletion: 75
        });

        // Create an Alumni
        const alumniUser = await User.create({ name: 'Jane Alumni', email: 'alumni@techcorp.com', password: 'password123', role: 'Alumni' });
        await Alumni.create({
            user: alumniUser._id, branch: 'IT', graduationYear: 2020, currentCompany: 'Tech Corp', designation: 'Senior Engineer', expertise: ['Cloud', 'Backend']
        });

        console.log('Database successfully seeded 🔥');
        process.exit();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedDB();
