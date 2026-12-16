//API logic 
//CRUD operations
const db=require('../config/db');

//GET API
const getAllStudents=(req,res)=>{
    const sql='SELECT* FROM students ORDER BY student_id DESC';
    db.query(sql,(err,results)=>{
        if(err){
            return res.status(500).json({
                message: 'Error fetching students',
                error: err.message
            });
        }
          res.status(200).json({
            message: 'Students fetched successfully',
            data: results
        });
    });
};
// Get student details by ID
const getStudentById = (req, res) => {
    const { id } = req.params;

    const sql = "SELECT * FROM students WHERE student_id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error fetching student details",
                error: err
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(result[0]);
    });
};



//POST API

const addStudent = (req, res) => {
    const {
        name,
        email,
        phone,
        course,
        year,
        date_of_birth,
        address,
        scholarship_name,
        total_marks,
        result
    } = req.body;

    const sql = `
        INSERT INTO students
        (
            name,
            email,
            Phone,
            course,
            year,
            date_of_birth,
            address,
            scholarship_name,
            total_marks,
            result
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
        name,
        email,
        phone,
        course,
        year,
        date_of_birth || null,
        address || null,
        scholarship_name || null,
        total_marks ?? null,
        result || null
    ];

    db.query(sql, values, (err, result) => {
        if (err) {
            console.error('Error adding student:', err);
            return res.status(500).json({
                message: 'Error adding student',
                error: err
            });
        }

        res.status(201).json({
            message: 'Student added successfully',
            studentId: result.insertId
        });
    });
};
//
// Delete Student
const deleteStudent = (req, res) => {
    const studentId = req.params.id;

    const sql = "DELETE FROM students WHERE student_id = ?";

    db.query(sql, [studentId], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error deleting student",
                error: err
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });
    });
};
//           
// Update Student
const updateStudent = (req, res) => {
    const { id } = req.params;

    const {
        name,
        email,
        phone,
        course,
        year,
        date_of_birth,
        address,
        scholarship_name,
        total_marks,
        result
    } = req.body;

    const sql = `
        UPDATE students
        SET
            name = ?,
            email = ?,
            Phone = ?,
            course = ?,
            year = ?,
            date_of_birth = ?,
            address = ?,
            scholarship_name = ?,
            total_marks = ?,
            result = ?
        WHERE student_id = ?
    `;

    const values = [
        name,
        email,
        phone,
        course,
        year,
        date_of_birth || null,
        address || null,
        scholarship_name || null,
        total_marks ?? null,
        result || null,
        id
    ];

    db.query(sql, values, (err, result) => {
        if (err) {
            console.error('Error updating student:', err);
            return res.status(500).json({
                message: 'Error updating student',
                error: err
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student updated successfully'
        });
    });
};

module.exports = {
    getAllStudents,
    addStudent,
    deleteStudent,
    updateStudent,
    getStudentById

};

