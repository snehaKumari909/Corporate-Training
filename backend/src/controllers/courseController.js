const Course = require("../models/Course");

// --------------------
// CREATE COURSE
// --------------------
exports.createCourse = async (req, res) => {
  try {
    const { title, description, category } = req.body;

    // Validate input
    if (!title || !description || !category) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Create course
    const course = await Course.create({
      title,
      description,
      category,
      createdBy: req.user._id, // from authMiddleware
    });

    res.status(201).json({
      message: "Course created successfully",
      course,
    });
  } catch (err) {
    console.error("Create Course Error:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// --------------------
// GET ALL COURSES
// --------------------
exports.getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find().populate(
      "createdBy",
      "name email role"
    );
    res.json(courses);
  } catch (err) {
    console.error("Get Courses Error:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// --------------------
// GET SINGLE COURSE BY ID
// --------------------
exports.getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate(
      "createdBy",
      "name email role"
    );

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json(course);
  } catch (err) {
    console.error("Course lookup error:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// --------------------
// DELETE COURSE
// --------------------
exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    await course.deleteOne();

    res.json({ message: "Course deleted successfully" });
  } catch (err) {
    console.error("Delete Course Error:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// --------------------
// UPDATE COURSE
// --------------------
exports.updateCourse = async (req, res) => {
  try {
    const { title, description, category } = req.body;

    // Find course
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    // Update fields only if provided
    if (title) course.title = title;
    if (description) course.description = description;
    if (category) course.category = category;

    // Save updated course
    await course.save();

    res.json({
      message: "Course updated successfully",
      course,
    });

  } catch (err) {
    console.error("Update Course Error:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


// --------------------
// UPLOAD COURSE CONTENT
// --------------------
exports.uploadContent = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    // Push file info into the course model
    course.content.push({
      fileName: req.file.filename,
      fileUrl: `/uploads/${req.file.filename}`
    });

    await course.save();

    res.json({
      message: "File uploaded successfully",
      file: req.file.filename,
    });
  } catch (err) {
    console.error("Upload Error:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
