export const storage = {
    getAuth: () => JSON.parse(localStorage.getItem('electromart_auth') || 'null'),
    setAuth: (d) => localStorage.setItem('electromart_auth', JSON.stringify(d)),
    clearAuth: () => localStorage.removeItem('electromart_auth'),
    getCart: () => JSON.parse(localStorage.getItem('electromart_cart') || '[]'),
    addToCart: (item) => {
        const cart = storage.getCart();
        const existing = cart.findIndex(i => i.id === item.id);
        if (existing > -1) { cart[existing].qty += 1; }
        else { cart.push({ ...item, qty: 1 }); }
        localStorage.setItem('electromart_cart', JSON.stringify(cart));
    },
    removeFromCart: (id) => {
        const cart = storage.getCart().filter(i => i.id !== id);
        localStorage.setItem('electromart_cart', JSON.stringify(cart));
    },
    getWishlist: () => JSON.parse(localStorage.getItem('electromart_wishlist') || '[]'),
    toggleWishlist: (item) => {
        const list = storage.getWishlist();
        const idx = list.findIndex(i => i.id === item.id);
        if (idx > -1) list.splice(idx, 1); else list.push(item);
        localStorage.setItem('electromart_wishlist', JSON.stringify(list));
    },
    getOrders: () => JSON.parse(localStorage.getItem('electromart_orders') || '[]'),
    placeOrder: (order) => {
        const orders = storage.getOrders();
        orders.unshift({ ...order, id: 'EM-' + Date.now(), date: new Date().toISOString(), status: 'Confirmed' });
        localStorage.setItem('electromart_orders', JSON.stringify(orders));
        localStorage.removeItem('electromart_cart');
    },
};
