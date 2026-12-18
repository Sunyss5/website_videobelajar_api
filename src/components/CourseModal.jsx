import { useState } from "react";
import { COURSE_CATEGORIES } from "../data/coursesData";

const FORM_CATEGORIES = COURSE_CATEGORIES.filter(
  (cat) => cat !== "Semua Kelas",
);

export default function CourseModal({
  initialData,
  isSubmitting = false,
  onClose,
  onSubmit,
}) {
  const isEditing = Boolean(initialData);

  const [title, setTitle] = useState(initialData?.title ?? "");
  const [category, setCategory] = useState(
    initialData?.category ?? FORM_CATEGORIES[0],
  );
  const [description, setDescription] = useState(
    initialData?.description ?? "",
  );
  const [instructorName, setInstructorName] = useState(
    initialData?.instructorName ?? "",
  );
  const [instructorRole, setInstructorRole] = useState(
    initialData?.instructorRole ?? "",
  );
  const [instructorCompany, setInstructorCompany] = useState(
    initialData?.instructorCompany ?? "",
  );
  const [price, setPrice] = useState(
    initialData ? String(initialData.price) : "300000",
  );
  const [rating, setRating] = useState(
    initialData ? String(initialData.rating) : "4.5",
  );
  const [reviewCount, setReviewCount] = useState(
    initialData ? String(initialData.reviewCount) : "10",
  );

  const handleSubmit = (e) => {
    e.preventDefault(); // Wajib agar browser tidak reload halaman
    onSubmit({
      ...(isEditing ? { id: initialData.id } : {}),
      title: title.trim(),
      category,
      description: description.trim(),
      instructorName: instructorName.trim(),
      instructorRole: instructorRole.trim(),
      instructorCompany: instructorCompany.trim(),
      price: Number(price),
      rating: Number(rating),
      reviewCount: Number(reviewCount),
      thumbnailIndex:
        initialData?.thumbnailIndex ?? Math.floor(Math.random() * 9) + 1,
      avatarIndex:
        initialData?.avatarIndex ?? Math.floor(Math.random() * 9) + 1,
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h4 className="heading-4">
            {isEditing ? "Edit Kelas" : "Tambah Kelas Baru"}
          </h4>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            disabled={isSubmitting}
          >
            &times;
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="body-small-medium form-label">
              Judul Kelas *
            </label>
            <input
              className="form-input"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="modal-form-grid">
            <div className="form-group">
              <label className="body-small-medium form-label">Kategori *</label>
              <select
                className="form-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {FORM_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="body-small-medium form-label">
                Harga (Rp) *
              </label>
              <input
                className="form-input"
                type="number"
                min="0"
                step="1000"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="body-small-medium form-label">Deskripsi *</label>
            <textarea
              className="form-input modal-textarea"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div className="modal-form-grid">
            <div className="form-group">
              <label className="body-small-medium form-label">
                Nama Instruktur *
              </label>
              <input
                className="form-input"
                type="text"
                value={instructorName}
                onChange={(e) => setInstructorName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="body-small-medium form-label">Jabatan *</label>
              <input
                className="form-input"
                type="text"
                value={instructorRole}
                onChange={(e) => setInstructorRole(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="modal-form-grid">
            <div className="form-group">
              <label className="body-small-medium form-label">
                Perusahaan *
              </label>
              <input
                className="form-input"
                type="text"
                value={instructorCompany}
                onChange={(e) => setInstructorCompany(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="body-small-medium form-label">
                Rating (1 - 5) *
              </label>
              <input
                className="form-input"
                type="number"
                min="1"
                max="5"
                step="0.5"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="body-small-medium form-label">
              Jumlah Ulasan *
            </label>
            <input
              className="form-input"
              type="number"
              min="0"
              value={reviewCount}
              onChange={(e) => setReviewCount(e.target.value)}
              required
            />
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="btn button-primary-outlined"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Batal
            </button>
            <button
              type="submit"
              className="btn button-primary-contained"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Menyimpan..."
                : isEditing
                  ? "Simpan Perubahan"
                  : "Simpan Kelas"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
