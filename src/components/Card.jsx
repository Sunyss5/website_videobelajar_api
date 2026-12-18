import "../assets/styles/main.css";

export default function Card({ course, onEdit, onDelete, disabled = false }) {
  return (
    <article className="card-container">
      <img
        className="card-thumbnail"
        src={course.thumbnail}
        alt={course.title}
      />
      <div className="card-desc">
        <h6 className="heading-6 card-desc-title">{course.title}</h6>
        <p className="body-medium-medium card-desc-content">
          {course.description}
        </p>
      </div>
      <div className="card-instructor">
        <img
          className="card-instructor-img"
          src={course.instructorAvatar}
          alt={course.instructorName}
        />
        <div className="card-instructor-desc">
          <span className="body-medium-medium card-instructor-name">
            {course.instructorName}
          </span>
          <div>
            <span className="body-small-regular card-instructor-role">
              {course.instructorRole} di{" "}
            </span>
            <span className="body-small-bold card-instructor-pt">
              {course.instructorCompany}
            </span>
          </div>
        </div>
      </div>
      <div className="card-bottom">
        <div className="card-rating">
          <div className="stars">
            <svg width="0" height="0" style={{ position: "absolute" }}>
              <defs>
                <linearGradient
                  id="half-grad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="50%" stopColor="#ffe66a" />
                  <stop offset="50%" stopColor="#E0E0E0" />
                </linearGradient>
              </defs>
            </svg>
            <svg className="star star-filled" viewBox="0 0 24 24">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
            <svg className="star star-filled" viewBox="0 0 24 24">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
            <svg className="star star-filled" viewBox="0 0 24 24">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
            <svg className="star star-half" viewBox="0 0 24 24">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
            <svg className="star star-empty" viewBox="0 0 24 24">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
          </div>
          <span className="card-rating-text">
            {course.rating} ({course.reviewCount})
          </span>
        </div>
        <span className="heading-4 card-price">
          {course.price >= 1000
            ? `Rp ${course.price / 1000}K`
            : `Rp ${course.price}`}
        </span>
      </div>
      <div className="card-actions">
        <button
          type="button"
          className="btn-card button-secondary-shadow"
          onClick={() => onEdit(course)}
          disabled={disabled}
        >
          Edit
        </button>
        <button
          type="button"
          className="btn-card button-danger-shadow"
          onClick={() => onDelete(course)}
          disabled={disabled}
        >
          Hapus
        </button>
      </div>
    </article>
  );
}
