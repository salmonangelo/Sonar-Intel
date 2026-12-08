import express from 'express';

const app = express();
app.use(express.json());
// 1. At the top with your other imports:
import collegeRoutes from "./routes/collegeRoutes.js";
import pulseRoutes from "./routes/pulseRoutes.js";

// 2. Down below where you have your other app.use() lines:
app.use("/api/colleges", collegeRoutes);
app.use("/api", pulseRoutes);
// Temporary array to act as our database for the test
let students = [];

// A simple root route
app.get('/', (req, res) => {
    res.status(200).json({ message: "Welcome to the API" });
});

// GET - Get all students
app.get('/api/students', (req, res) => {
    res.status(200).json(students);
});

// POST - Create a new student
app.post('/api/students', (req, res) => {
    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        email: req.body.email,
        age: req.body.age
    };
    students.push(newStudent);
    res.status(201).json(newStudent);
});

// Export the app for Supertest
export default app;

// Only listen if we are NOT testing
if (process.env.NODE_ENV !== 'test') {
    const PORT = 3000;
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}