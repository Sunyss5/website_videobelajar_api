import { useCallback, useEffect, useState } from "react";
import {
  createCourse,
  deleteCourse,
  getCourses,
  updateCourse,
} from "../services/api/courseService";

const getErrorMessage = (err, fallback) =>
  err?.friendlyMessage || err?.message || fallback;

export default function useCourses() {
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // READ awal saat komponen pertama kali mount (aman terhadap StrictMode via flag isActive)
  useEffect(() => {
    let isActive = true;

    async function loadInitialCourses() {
      try {
        const data = await getCourses();
        if (isActive) {
          setCourses(data);
          setError(null);
        }
      } catch (err) {
        if (isActive) {
          setError(getErrorMessage(err, "Gagal memuat daftar kelas."));
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    loadInitialCourses();

    return () => {
      isActive = false;
    };
  }, []);

  // READ manual (dipanggil tombol "Muat Ulang" atau "Coba Lagi")
  const fetchCourses = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getCourses();
      setCourses(data);
    } catch (err) {
      setError(getErrorMessage(err, "Gagal memuat daftar kelas."));
    } finally {
      setIsLoading(false);
    }
  }, []);

  // CREATE — kirim ke MockAPI lalu tambahkan hasil server ke state lokal
  const addCourse = useCallback(async (newCourseData) => {
    setIsSubmitting(true);
    setError(null);
    try {
      const created = await createCourse(newCourseData);
      setCourses((prevCourses) => [created, ...prevCourses]);
      return { success: true, data: created };
    } catch (err) {
      const message = getErrorMessage(err, "Gagal menambahkan kelas baru.");
      setError(message);
      return { success: false, error: message };
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  // UPDATE — kirim perubahan ke MockAPI lalu perbarui item yang cocok di state lokal
  const editCourse = useCallback(async (updatedCourse) => {
    setIsSubmitting(true);
    setError(null);
    try {
      const saved = await updateCourse(updatedCourse.id, updatedCourse);
      setCourses((prevCourses) =>
        prevCourses.map((course) => (course.id === saved.id ? saved : course)),
      );
      return { success: true, data: saved };
    } catch (err) {
      const message = getErrorMessage(err, "Gagal memperbarui data kelas.");
      setError(message);
      return { success: false, error: message };
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  // DELETE — hapus di MockAPI lalu buang dari state lokal
  const removeCourse = useCallback(async (courseId) => {
    setIsSubmitting(true);
    setError(null);
    try {
      await deleteCourse(courseId);
      setCourses((prevCourses) =>
        prevCourses.filter((course) => course.id !== courseId),
      );
      return { success: true };
    } catch (err) {
      const message = getErrorMessage(err, "Gagal menghapus kelas.");
      setError(message);
      return { success: false, error: message };
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  return {
    courses,
    isLoading,
    isSubmitting,
    error,
    fetchCourses,
    addCourse,
    editCourse,
    removeCourse,
  };
}