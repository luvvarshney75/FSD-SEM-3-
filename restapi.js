
const express = require("express");

const app = express();

// Middleware to read JSON data
app.use(express.json());

// Fake database
let students = [
    {
        id: 1,
        name: "Deepak Dhull",
        branch: "CSE",
        semester: 3,
        cgpa: 8.4
    },
    {
        id: 2,
        name: "Riya Sharma",
        branch: "CSE-DS",
        semester: 3,
        cgpa: 9.1
    },
    {
        id: 3,
        name: "Aman Verma",
        branch: "IT",
        semester: 3,
        cgpa: 7.6
    }
];

let nextId = 4;

// ----------------------------------
// 1. CREATE - POST
// ----------------------------------

app.post("/students", (req, res) => {

    const { name, branch, semester, cgpa } = req.body;

    const newStudent = {
        id: nextId++,
        name,
        branch,
        semester,
        cgpa
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});


// ----------------------------------
// 2. READ ALL - GET
// ----------------------------------

app.get("/students", (req, res) => {

    res.status(200).json(students);

});


// ----------------------------------
// 3. READ SINGLE STUDENT - GET
// ----------------------------------

app.get("/students/:id", (req, res) => {

    const id = Number(req.params.id);

    const student = students.find((s) => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.status(200).json(student);

});


// ----------------------------------
// 4. UPDATE - PUT
// ----------------------------------

app.put("/students/:id", (req, res) => {

    const id = Number(req.params.id);

    const student = students.find((s) => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const { name, branch, semester, cgpa } = req.body;

    student.name = name;
    student.branch = branch;
    student.semester = semester;
    student.cgpa = cgpa;

    res.status(200).json({
        message: "Student updated successfully",
        student: student
    });

});


// ----------------------------------
// 5. DELETE - DELETE
// ----------------------------------

app.delete("/students/:id", (req, res) => {

    const id = Number(req.params.id);

    const before = students.length;

    students = students.filter((s) => s.id !== id);

    if (students.length === before) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.status(200).json({
        message: "Student deleted successfully"
    });

});


// ----------------------------------
// SERVER
// ----------------------------------

const PORT = 4000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
