import { useState } from "react";
import "../assets/styles/main.css";
import { COURSE_CATEGORIES } from "../data/coursesData";
import Card from "./Card";
import CourseModal from "./CourseModal";

export default function Course({
  courses,
  isLoading,
  isSubmitting,
  error,
  onRefresh,
  onAddCourse,
  onUpdateCourse,
  onDeleteCourse,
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

  const handleDeleteClick = async (course) => {
    if (window.confirm(`Yakin ingin menghapus kelas "${course.title}"?`)) {
      await onDeleteCourse(course.id);
    }
  };

  const handleModalSubmit = async (formData) => {
    const result = editingCourse
      ? await onUpdateCourse(formData)
      : await onAddCourse(formData);

    if (result?.success) {
      setIsModalOpen(false);
      setEditingCourse(null);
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
            disabled={isLoading || isSubmitting}
          >
            + Tambah Kelas
          </button>
          <button
            type="button"
            className="btn button-primary-outlined"
            onClick={onRefresh}
            disabled={isLoading || isSubmitting}
          >
            {isLoading ? "Memuat..." : "Muat Ulang"}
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

      {error && (
        <div className="course-error-box" role="alert">
          <p className="body-medium-medium">{error}</p>
          <button
            type="button"
            className="btn button-primary-outlined"
            onClick={onRefresh}
            disabled={isLoading}
          >
            Coba Lagi
          </button>
        </div>
      )}

      {isLoading ? (
        <div className="course-status-box">
          <p className="body-medium-medium">Memuat daftar kelas dari server...</p>
        </div>
      ) : filteredCourses.length > 0 ? (
        <div className="course-grid-container">
          {filteredCourses.map((course) => (
            <Card
              key={course.id}
              course={course}
              onEdit={handleOpenEdit}
              onDelete={handleDeleteClick}
              disabled={isSubmitting}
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
          isSubmitting={isSubmitting}
          onClose={() => {
            if (!isSubmitting) {
              setIsModalOpen(false);
              setEditingCourse(null);
            }
          }}
          onSubmit={handleModalSubmit}
        />
      )}
    </section>
  );
}