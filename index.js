const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const cors = require("cors");

const app = express();
const PORT = 5000;


app.use(cors()); 
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));
app.use(express.static("build"));

// mongoose.connect('mongodb://localhost:27017/data') //mongoose compass
mongoose.connect('mongodb+srv://phanipriya:Phanipriy%40121@cluster-1.hxqh6xk.mongodb.net/phanipriya')

  .then(() => {
    console.log("dB connected");
  })
  .catch((err) => {
    console.log("dB connection error:", err);
  });


const studentSchema = new mongoose.Schema({
    name: String,
    fatherName: String,
    eId: String,
    sDate: String,
    eDate: String
});

// const Student = mongoose.model('Student', studentSchema); //mongoose compass

const Student = mongoose.model('Student', studentSchema, 'result management');


app.post("/students/addstudent", async (req, res) => {
  try {
    const addStudent = new Student({
      name: req.body.name,
      fatherName: req.body.fatherName,
      eId: req.body.eId,
      sDate: req.body.sDate,
      eDate: req.body.eDate
    });

    
    const savedData = await addStudent.save();
    
    console.log({ message: "user registered", details: savedData });
    res.status(200).send({ message: "user registered", value: req.body });

  } catch (err) {
    console.log("Error saving to DB:", err);
    res.status(500).send({ message: "Failed to add student", error: err });
  }
});


app.get("/", (req, res) => {
  res.send("Backend is running successfully");
});


app.get("/students/getall", async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (err) {
    res.status(500).json({ message: "Error fetching data", error: err });
  }
});


app.get("/students/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    res.status(200).json(student);
  } catch (err) {
    res.status(400).json("Error: " + err);
  }
});


app.put('/students/:id', (req, res) => {
  Student.findByIdAndUpdate(req.params.id, {
    $set: req.body
  }, { new: true })
    .then(result => {
       res.status(200).json({ message: "Student updated!", value: result });
       console.log("Record updated");
    })
    .catch(err => res.status(400).json("Error: " + err));
});


app.delete("/students/:id", (req, res) => {
  Student.findByIdAndDelete(req.params.id)
    .then(() => {
      res.status(200).json({ message: "Student deleted successfully." });
    })
    .catch(err => res.status(400).json("Error: " + err));
});


app.delete("/students/:id", (req, res) => {
  Student.findByIdAndDelete(req.params.id)
    .then(() => res.status(200).json("Deleted"))
    .catch(err => res.status(400).json(err));
});


// const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});