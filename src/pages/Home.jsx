import { useEffect, useState } from "react";
import "../assets/styles/main.css";
import Course from "../components/Course";
import Cta from "../components/Cta";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import {
  DEFAULT_INSTRUCTOR_AVATAR,
  DEFAULT_THUMBNAIL,
  INITIAL_COURSES,
} from "../data/coursesData";

const STORAGE_KEY = "videobelajar_courses";

function loadSavedCourses() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return INITIAL_COURSES;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : INITIAL_COURSES;
  } catch {
    return INITIAL_COURSES;
  }
}

export default function Home() {
  const [courses, setCourses] = useState(loadSavedCourses);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
  }, [courses]);

  const handleResetCourses = () => {
    setCourses(INITIAL_COURSES);
  };

  const handleAddCourse = (newCourseData) => {
    const newCourse = {
      ...newCourseData,
      id: Date.now(), // ID unik sederhana dari timestamp saat ini
      thumbnail: newCourseData.thumbnail || DEFAULT_THUMBNAIL,
      instructorAvatar: DEFAULT_INSTRUCTOR_AVATAR,
    };
    setCourses((prevCourses) => [newCourse, ...prevCourses]);
  };

  const handleUpdateCourse = (updatedCourse) => {
    setCourses((prevCourses) =>
      prevCourses.map((course) =>
        course.id === updatedCourse.id
          ? {
              ...course,
              ...updatedCourse,
              thumbnail: updatedCourse.thumbnail || course.thumbnail,
            }
          : course,
      ),
    );
  };

  const handleDeleteCourse = (courseId) => {
    setCourses((prevCourses) =>
      prevCourses.filter((course) => course.id !== courseId),
    );
  };

  return (
    <>
      <Navbar></Navbar>
      <main className="main-container">
        <Hero></Hero>
        <Course
          courses={courses}
          onAddCourse={handleAddCourse}
          onUpdateCourse={handleUpdateCourse}
          onDeleteCourse={handleDeleteCourse}
          onResetCourses={handleResetCourses}
        />
        <Cta></Cta>
      </main>
      <Footer></Footer>
    </>
  );
}
