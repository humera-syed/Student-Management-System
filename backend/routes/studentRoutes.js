

const express = require('express');
const router = express.Router();

const {
    getAllStudents,
    addStudent,
    deleteStudent,
    updateStudent,
    getStudentById
} = require('../controllers/studentController');

// GET all students
router.get('/', getAllStudents);

//get by id
router.get('/:id',getStudentById);

// POST add new student
router.post('/', addStudent);

// PUT update student
router.put('/:id', updateStudent);

// DELETE student
router.delete('/:id', deleteStudent);

module.exports = router;
