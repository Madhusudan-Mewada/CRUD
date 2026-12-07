import express from "express";
import mysql, { createConnection } from "mysql2";
import cors from "cors";


const app = express();
const port = 8080;
app.use(cors());
app.use(express.json());

const db = createConnection({
    host: "localhost",
    user: "root",
    password: "SRG@123m",
    database: "student"
});

db.connect((err) => {
    if (err) {
        console.error("Error connecting to the database:", err);
        return;
    }
    console.log("Connected to the database");
});

app.get("/", (req, res) => {
    const sql = "SELECT * FROM students";
    db.query(sql, (err, data) => {
        if (err) {
            console.log("Error fetching data:", err);
            return res.status(500).json({
                isSuccess: false,
                message: "Error fetching data",
                timestamp: new Date().toISOString(),
                error: err,
                data: null
            });
        }

        return res.status(200).json({
            isSuccess: true,
            message: "Data fetched successfully",
            timestamp: new Date().toISOString(),
            error: null,
            data: {
                result: data,
                totalRecords: data.length
            },
        });
    });
});

app.post("/student", (req, res) => {
    const sql = "INSERT INTO students (name, email) VALUES (?, ?)";
    const values = [req.body.name, req.body.email];
    db.query(sql, values, (err, data) => {
        if (err) {
            console.log("Error inserting data:", err);
            return res.status(500).json({
                isSuccess: false,
                message: "Error inserting data",
                timestamp: new Date().toISOString(),
                error: err,
                data: null
            });
        }

        return res.status(200).json({
            isSuccess: true,
            message: "Data inserted successfully",
            timestamp: new Date().toISOString(),
            error: null,
            data: {
                result: data,
                totalRecords: data.length
            },
        });
    })
});

app.get("/read/:id", (req, res) => {
    const sql = "SELECT * FROM students WHERE id = ?";
    const values = [req.params.id];
    db.query(sql, values, (err, data) => {
        if (err) {
            console.log("Error fetching data:", err);
            return res.status(500).json({
                isSuccess: false,
                message: "Error fetching data",
                timestamp: new Date().toISOString(),
                error: err,
                data: null
            });
        }

        return res.status(200).json({
            isSuccess: true,
            message: "Data fetched successfully",
            timestamp: new Date().toISOString(),
            error: null,
            data: {
                result: data,
                totalRecords: data.length
            },
        });
    });
});


app.delete("/delete/:id", (req, res) => {
    const sql = "DELETE FROM students WHERE id = ?";
    const values = [req.params.id];
    db.query(sql, values, (err, data) => {
        if (err) {
            console.log("Error deleting data:", err);
            return res.status(500).json({
                isSuccess: false,
                message: "Error deleting data",
                timestamp: new Date().toISOString(),
                error: err,
                data: null
            });
        }

        return res.status(200).json({
            isSuccess: true,
            message: "Data deleted successfully",
            timestamp: new Date().toISOString(),
            error: null,
            data: {
                result: data,
                totalRecords: data.length
            },
        });
    });
});


app.put("/update/:id", (req, res) => {
    const sql = "UPDATE students SET name = ?, email = ? WHERE id = ?";
    const values = [req.body.name, req.body.email, req.params.id];
    db.query(sql, values, (err, data) => {
        if (err) {
            console.log("Error updating data:", err);
            return res.status(500).json({
                isSuccess: false,
                message: "Error updating data",
                timestamp: new Date().toISOString(),
                error: err,
                data: null
            });
        }

        return res.status(200).json({
            isSuccess: true,
            message: "Data updated successfully",
            timestamp: new Date().toISOString(),
            error: null,
            data: {
                result: data,
                totalRecords: data.length
            },
        });
    })
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});