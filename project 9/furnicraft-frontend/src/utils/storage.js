export const storage = {
    getAuth: () => JSON.parse(localStorage.getItem('furnicraft_auth') || 'null'),
    setAuth: (d) => localStorage.setItem('furnicraft_auth', JSON.stringify(d)),
    clearAuth: () => localStorage.removeItem('furnicraft_auth'),
    getCart: () => JSON.parse(localStorage.getItem('furnicraft_cart') || '[]'),
    addToCart: (item) => {
        const cart = storage.getCart();
        const existing = cart.findIndex(i => i.id === item.id);
        if (existing > -1) { cart[existing].qty += 1; }
        else { cart.push({ ...item, qty: 1 }); }
        localStorage.setItem('furnicraft_cart', JSON.stringify(cart));
    },
    removeFromCart: (id) => {
        const cart = storage.getCart().filter(i => i.id !== id);
        localStorage.setItem('furnicraft_cart', JSON.stringify(cart));
    },
    getWishlist: () => JSON.parse(localStorage.getItem('furnicraft_wishlist') || '[]'),
    toggleWishlist: (item) => {
        const list = storage.getWishlist();
        const idx = list.findIndex(i => i.id === item.id);
        if (idx > -1) list.splice(idx, 1); else list.push(item);
        localStorage.setItem('furnicraft_wishlist', JSON.stringify(list));
    },
    getOrders: () => JSON.parse(localStorage.getItem('furnicraft_orders') || '[]'),
    placeOrder: (order) => {
        const orders = storage.getOrders();
        orders.unshift({ ...order, id: 'FC-' + Date.now(), date: new Date().toISOString(), status: 'Processing' });
        localStorage.setItem('furnicraft_orders', JSON.stringify(orders));
        localStorage.removeItem('furnicraft_cart');
    },
};
