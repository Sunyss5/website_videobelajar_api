import { useState } from "react";
import "../assets/styles/main.css";
import { COURSE_CATEGORIES } from "../data/coursesData";
import Card from "./Card";
import CourseModal from "./CourseModal";

export default function Course({
  courses,
  onAddCourse,
  onUpdateCourse,
  onDeleteCourse,
  onResetCourses,
}) {
  const [activeCategory, setActiveCategory] = useState("Semua Kelas");
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);

  const filteredCourses = courses.filter((course) => {
    const matchesCategory =
      activeCategory === "Semua Kelas" || course.category === activeCategory;

    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      course.title.toLowerCase().includes(query) ||
      course.instructorName.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  const handleOpenAdd = () => {
    setEditingCourse(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (course) => {
    setEditingCourse(course);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (course) => {
    if (window.confirm(`Yakin ingin menghapus kelas "${course.title}"?`)) {
      onDeleteCourse(course.id);
    }
  };

  return (
    <section id="koleksi-kelas" className="course-container">
      <div className="course-header-row">
        <div className="course-header">
          <h3 className="heading-3 course-header-title">
            Koleksi Video Pembelajaran Unggulan
          </h3>
          <p className="body-medium-medium course-header-desc">
            Jelajahi Dunia Pengetahuan Melalui Pilihan Kami!
          </p>
        </div>
        <div className="course-header-actions">
          <button
            type="button"
            className="btn button-primary-contained"
            onClick={handleOpenAdd}
          >
            + Tambah Kelas
          </button>
          <button
            type="button"
            className="btn button-primary-outlined"
            onClick={() => {
              if (window.confirm("Kembalikan semua data kelas ke data awal?")) {
                onResetCourses();
                setActiveCategory("Semua Kelas");
                setSearchQuery("");
              }
            }}
          >
            Reset Data
          </button>
        </div>
      </div>
      <div className="course-controls">
        <nav className="course-tab">
          {COURSE_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`tab-item body-medium-medium ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </nav>
        <input
          type="search"
          className="form-input course-search-input"
          placeholder="Cari kelas atau instruktur..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      {filteredCourses.length > 0 ? (
        <div className="course-grid-container">
          {filteredCourses.map((course) => (
            <Card
              key={course.id}
              course={course}
              onEdit={handleOpenEdit}
              onDelete={handleDeleteClick}
            />
          ))}
        </div>
      ) : (
        <p className="body-medium-medium course-empty-text">
          Kelas tidak ditemukan. Coba kata kunci atau kategori lain.
        </p>
      )}
      {isModalOpen && (
        <CourseModal
          key={editingCourse ? editingCourse.id : "new"}
          initialData={editingCourse}
          onClose={() => {
            setIsModalOpen(false);
            setEditingCourse(null);
          }}
          onSubmit={(formData) => {
            if (editingCourse) {
              onUpdateCourse(formData);
            } else {
              onAddCourse(formData);
            }
            setIsModalOpen(false);
            setEditingCourse(null);
          }}
        />
      )}
    </section>
  );
}
