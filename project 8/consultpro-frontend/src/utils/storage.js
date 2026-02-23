export const storage = {
    getAuth: () => JSON.parse(localStorage.getItem('consultpro_auth') || 'null'),
    setAuth: (d) => localStorage.setItem('consultpro_auth', JSON.stringify(d)),
    clearAuth: () => localStorage.removeItem('consultpro_auth'),
    getBookings: () => JSON.parse(localStorage.getItem('consultpro_bookings') || '[]'),
    saveBooking: (b) => {
        const bookings = storage.getBookings();
        bookings.unshift({ ...b, id: Date.now(), createdAt: new Date().toISOString() });
        localStorage.setItem('consultpro_bookings', JSON.stringify(bookings));
    },
};
