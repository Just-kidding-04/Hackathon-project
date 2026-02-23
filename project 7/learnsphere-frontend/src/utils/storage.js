export const storage = {
    getAuth: () => JSON.parse(localStorage.getItem('learnsphere_auth') || 'null'),
    setAuth: (d) => localStorage.setItem('learnsphere_auth', JSON.stringify(d)),
    clearAuth: () => localStorage.removeItem('learnsphere_auth'),
    getEnrolledCourses: () => JSON.parse(localStorage.getItem('learnsphere_courses') || '[]'),
    enrollCourse: (c) => {
        const courses = storage.getEnrolledCourses();
        courses.unshift({ ...c, enrolledAt: new Date().toISOString() });
        localStorage.setItem('learnsphere_courses', JSON.stringify(courses));
    },
};
