export const storage = {
    getAuth: () => JSON.parse(localStorage.getItem('pitchspark_auth') || 'null'),
    setAuth: (d) => localStorage.setItem('pitchspark_auth', JSON.stringify(d)),
    clearAuth: () => localStorage.removeItem('pitchspark_auth'),
    getPitches: () => JSON.parse(localStorage.getItem('pitchspark_pitches') || '[]'),
    savePitch: (p) => {
        const pitches = storage.getPitches();
        pitches.unshift({ ...p, id: Date.now(), createdAt: new Date().toISOString() });
        localStorage.setItem('pitchspark_pitches', JSON.stringify(pitches));
    },
};
