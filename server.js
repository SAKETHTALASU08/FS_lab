const express = require("express");
const bodyParser = require("body-parser");
const multer = require("multer");
const cors = require("cors");

const app = express();
const upload = multer(); // for parsing multipart/form-data

app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Route for handling form submission
app.post("/register", upload.single("photo"), (req, res) => {
    console.log("Form Data Received:");
    console.log(req.body);
    if (req.file) {
        console.log("Uploaded file:", req.file.originalname);
    }
    res.send("Registration successful! Check server console for details.");
});

// Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
