export const getStorage = (key, defaultValue = null) => {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
};

export const setStorage = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
};

export const removeStorage = (key) => {
    localStorage.removeItem(key);
};
