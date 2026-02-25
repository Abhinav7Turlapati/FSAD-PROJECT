export const getCart = () => {
    const stored = localStorage.getItem("pharmacy_cart");
    if (!stored) {
        return [];
    }
    return JSON.parse(stored);
};

export const addToCart = (items, patientName) => {
    const existing = getCart();

    items.forEach(item => {
        // Basic item structure
        existing.push({
            id: `cart_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
            patientName: patientName,
            name: item.name,
            dosage: item.dosage,
            qty: item.qty,
            addedAt: new Date().toLocaleDateString()
        });
    });

    localStorage.setItem(
        "pharmacy_cart",
        JSON.stringify(existing)
    );
};

export const removeFromCart = (itemId) => {
    const existing = getCart();
    const updated = existing.filter(item => item.id !== itemId);
    localStorage.setItem("pharmacy_cart", JSON.stringify(updated));
};

export const clearCart = (patientName) => {
    const existing = getCart();
    const updated = existing.filter(item => item.patientName !== patientName);
    localStorage.setItem("pharmacy_cart", JSON.stringify(updated));
};
