
const express = require('express');
const cors = require('cors');
const db = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.use('/api/students', studentRoutes);//receve data from JSON
app.get('/test', (req, res) => {
    res.send('Test route is working!');
});

// Test route
app.get('/', (req, res) => {
    res.send('Student Management API is running!');
});
// Test database connection
db.getConnection((err, connection) => {
    if (err) {
        console.log('Database connection failed:', err.message);
        return;
    }

    console.log('MySQL Database Connected Successfully!');

    connection.release();
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
