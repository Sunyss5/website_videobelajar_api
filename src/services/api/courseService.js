import apiClient from "./apiClient";
import { getInstructor, getThumbnail } from "../../data/coursesData";

const COURSES_ENDPOINT = "/courses";

// Mengubah data mentah dari MockAPI agar sesuai kebutuhan komponen UI (Card & CourseModal)
const normalizeCourse = (course) => {
  const thumbnailIndex = Number(course.thumbnailIndex) || 1;
  const avatarIndex = Number(course.avatarIndex) || 1;

  return {
    ...course,
    id: String(course.id),
    price: Number(course.price) || 0,
    rating: Number(course.rating) || 4.5,
    reviewCount: Number(course.reviewCount) || 0,
    thumbnailIndex,
    avatarIndex,
    thumbnail: getThumbnail(thumbnailIndex),
    instructorAvatar: getInstructor(avatarIndex),
  };
};

// Menyaring field yang dikirim ke MockAPI (POST/PUT) agar sesuai skema database
const buildCoursePayload = (courseData) => ({
  title: courseData.title,
  description: courseData.description,
  category: courseData.category,
  instructorName: courseData.instructorName,
  instructorRole: courseData.instructorRole,
  instructorCompany: courseData.instructorCompany,
  rating: Number(courseData.rating),
  reviewCount: Number(courseData.reviewCount),
  price: Number(courseData.price),
  thumbnailIndex: Number(courseData.thumbnailIndex) || 1,
  avatarIndex: Number(courseData.avatarIndex) || 1,
});

// 1. READ — Ambil seluruh daftar kelas
export async function getCourses() {
  const { data } = await apiClient.get(COURSES_ENDPOINT);
  return Array.isArray(data) ? data.map(normalizeCourse) : [];
}

// 2. CREATE — Tambah kelas baru
export async function createCourse(courseData) {
  const payload = buildCoursePayload(courseData);
  const { data } = await apiClient.post(COURSES_ENDPOINT, payload);
  return normalizeCourse(data);
}

// 3. UPDATE — Ubah data kelas berdasarkan ID
export async function updateCourse(id, courseData) {
  const payload = buildCoursePayload(courseData);
  const { data } = await apiClient.put(`${COURSES_ENDPOINT}/${id}`, payload);
  return normalizeCourse(data);
}

// 4. DELETE — Hapus kelas berdasarkan ID
export async function deleteCourse(id) {
  const { data } = await apiClient.delete(`${COURSES_ENDPOINT}/${id}`);
  return data;
}