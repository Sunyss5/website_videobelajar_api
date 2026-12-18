import "../assets/styles/main.css";
import Course from "../components/Course";
import Cta from "../components/Cta";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import useCourses from "../hooks/useCourses";

export default function Home() {
  const {
    courses,
    isLoading,
    isSubmitting,
    error,
    fetchCourses,
    addCourse,
    editCourse,
    removeCourse,
  } = useCourses();

  return (
    <>
      <Navbar />
      <main className="main-container">
        <Hero />
        <Course
          courses={courses}
          isLoading={isLoading}
          isSubmitting={isSubmitting}
          error={error}
          onRefresh={fetchCourses}
          onAddCourse={addCourse}
          onUpdateCourse={editCourse}
          onDeleteCourse={removeCourse}
        />
        <Cta />
      </main>
      <Footer />
    </>
  );
}