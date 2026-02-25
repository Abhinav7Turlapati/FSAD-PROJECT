import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getCart, removeFromCart, clearCart } from '../../utils/cartStorage';
import Button from '../../components/ui/Button';
import { FiShoppingCart, FiTrash2, FiCreditCard } from 'react-icons/fi';

export default function PharmacyCart() {
    const { user } = useAuth();
    const [cartItems, setCartItems] = useState([]);
    const [isCheckingOut, setIsCheckingOut] = useState(false);

    useEffect(() => {
        loadCart();
    }, [user]);

    const loadCart = () => {
        if (!user) return;
        const all = getCart();
        // Safely check names
        const normalize = str => (str || '').toLowerCase().trim();
        const currentUserName = normalize(user.name);

        const items = all.filter(i => normalize(i.patientName) === currentUserName || normalize(i.patientName) === "patient");
        setCartItems(items);
    };

    const handleRemove = (id) => {
        removeFromCart(id);
        loadCart();
    };

    const handleCheckout = () => {
        setIsCheckingOut(true);
        // Simulate order processing
        setTimeout(() => {
            clearCart(user?.name);
            alert("Order placed successfully! The pharmacy has received your order.");
            setIsCheckingOut(false);
            setCartItems([]);
        }, 1500);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                    <FiShoppingCart className="text-[#2563EB]" /> Pharmacy Cart
                </h1>
            </div>

            {cartItems.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
                    <FiShoppingCart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                    <h2 className="text-xl font-semibold text-gray-700 mb-2">Your cart is empty</h2>
                    <p className="text-gray-500">Go to your prescriptions to add medicines to your cart.</p>
                </div>
            ) : (
                <div className="grid lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-4">
                        {cartItems.map((item) => (
                            <div key={item.id} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex justify-between items-center">
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg">{item.name}</h3>
                                    <p className="text-sm text-gray-500">Dosage: {item.dosage}</p>
                                    <p className="text-sm text-gray-500 mt-1">Quantity: <span className="font-medium">{item.qty}</span></p>
                                </div>
                                <button
                                    onClick={() => handleRemove(item.id)}
                                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-100"
                                    aria-label="Remove item"
                                >
                                    <FiTrash2 className="w-5 h-5" />
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="lg:col-span-1">
                        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm sticky top-24">
                            <h3 className="font-bold text-gray-900 text-lg mb-4">Order Summary</h3>
                            <div className="space-y-3 text-gray-600 mb-6 border-b border-gray-100 pb-6">
                                <div className="flex justify-between">
                                    <span>Items ({cartItems.length})</span>
                                    <span>Standard Price</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Shipping</span>
                                    <span className="text-green-600 font-medium">Free</span>
                                </div>
                            </div>
                            <div className="flex justify-between font-bold text-xl text-gray-900 mb-6">
                                <span>Total</span>
                                <span>To be calculated</span>
                            </div>
                            <Button
                                onClick={handleCheckout}
                                disabled={isCheckingOut}
                                className="w-full flex justify-center items-center gap-2 py-3"
                            >
                                {isCheckingOut ? 'Processing...' : (
                                    <>
                                        <FiCreditCard className="w-5 h-5" /> Checkout Order
                                    </>
                                )}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
