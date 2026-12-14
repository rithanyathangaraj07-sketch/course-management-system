
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [courses, setCourses] = useState(() => {
    return JSON.parse(localStorage.getItem("courses")) || [
      { id: 1, name: "Python Programming", duration: "3 Months", fees: 5000 },
      { id: 2, name: "Web Development", duration: "4 Months", fees: 7000 },
      { id: 3, name: "Java Programming", duration: "3 Months", fees: 6000 }
    ];
  });

  const [students, setStudents] = useState(() => {
    return JSON.parse(localStorage.getItem("students")) || [];
  });

  const [courseName, setCourseName] = useState("");
  const [duration, setDuration] = useState("");
  const [fees, setFees] = useState("");
  const [search, setSearch] = useState("");

  const [studentName, setStudentName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("");

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("courses", JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // Add or Update Course
  const handleCourseSubmit = (e) => {
    e.preventDefault();

    if (!courseName || !duration || fees === "") {
      alert("Please fill all course details");
      return;
    }

    if (editId) {
      setCourses(courses.map(course =>
        course.id === editId
          ? { ...course, name: courseName, duration, fees: Number(fees) }
          : course
      ));
      setEditId(null);
      alert("Course updated successfully");
    } else {
      const newCourse = {
        id: Date.now(),
        name: courseName,
        duration: duration,
        fees: Number(fees)
      };

      setCourses([...courses, newCourse]);
      alert("Course added successfully");
    }

    setCourseName("");
    setDuration("");
    setFees("");
  };

  // Edit Course
  const editCourse = (course) => {
    setCourseName(course.name);
    setDuration(course.duration);
    setFees(course.fees);
    setEditId(course.id);
  };

  // Delete Course
  const deleteCourse = (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      setCourses(courses.filter(course => course.id !== id));
      setStudents(students.filter(student => student.courseId !== id));
    }
  };

  // Student Enrollment
  const handleEnrollment = (e) => {
    e.preventDefault();

    if (!studentName || !email || !selectedCourse) {
      alert("Please fill all enrollment details");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: studentName,
      email: email,
      courseId: Number(selectedCourse)
    };

    setStudents([...students, newStudent]);

    setStudentName("");
    setEmail("");
    setSelectedCourse("");

    alert("Student enrolled successfully");
  };

  // Search Courses
  const filteredCourses = courses.filter(course =>
    course.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <header>
        <h1>Course Management System</h1>
        <p>Manage Courses and Student Enrollments</p>
      </header>

      {/* Add Course Section */}
      <section className="card">
        <h2>{editId ? "Edit Course" : "Add New Course"}</h2>

        <form onSubmit={handleCourseSubmit}>
          <input
            type="text"
            placeholder="Course Name"
            value={courseName}
            onChange={(e) => setCourseName(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Duration (Example: 3 Months)"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Course Fees"
            value={fees}
            onChange={(e) => setFees(e.target.value)}
            min="0"
            required
          />

          <button type="submit">
            {editId ? "Update Course" : "Add Course"}
          </button>

          {editId && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setCourseName("");
                setDuration("");
                setFees("");
              }}
            >
              Cancel
            </button>
          )}
        </form>
      </section>

      {/* Available Courses */}
      <section className="card">
        <h2>Available Courses</h2>

        <input
          type="text"
          placeholder="Search Course..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <table>
          <thead>
            <tr>
              <th>Course Name</th>
              <th>Duration</th>
              <th>Fees (₹)</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredCourses.map(course => (
              <tr key={course.id}>
                <td>{course.name}</td>
                <td>{course.duration}</td>
                <td>₹{course.fees}</td>
                <td>
                  <button onClick={() => editCourse(course)}>
                    Edit
                  </button>

                  <button
                    className="delete"
                    onClick={() => deleteCourse(course.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {filteredCourses.length === 0 && (
              <tr>
                <td colSpan="4">No courses found</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      {/* Student Enrollment */}
      <section className="card">
        <h2>Student Enrollment Form</h2>

        <form onSubmit={handleEnrollment}>
          <input
            type="text"
            placeholder="Student Name"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            required
          >
            <option value="">Select a Course</option>

            {courses.map(course => (
              <option key={course.id} value={course.id}>
                {course.name}
              </option>
            ))}
          </select>

          <button type="submit">Enroll Student</button>
        </form>
      </section>

      {/* Enrolled Students */}
      <section className="card">
        <h2>Enrolled Students</h2>

        <table>
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Email</th>
              <th>Selected Course</th>
            </tr>
          </thead>

          <tbody>
            {students.map(student => {
              const course = courses.find(
                c => c.id === student.courseId
              );

              return (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{course ? course.name : "Course unavailable"}</td>
                </tr>
              );
            })}

            {students.length === 0 && (
              <tr>
                <td colSpan="3">No students enrolled yet</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      <footer>
        <p>Course Management System © 2026</p>
      </footer>

    </div>
  );
}

export default App;
