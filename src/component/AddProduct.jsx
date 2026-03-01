import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";

function AddProduct() {
    const [formData, setFormData] = useState({
        title: "",
        price: "",
        img: "",
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [user, setUser] = useState(null);

    const { id } = useParams();
    const navigate = useNavigate();

    // Auth check
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
                setUser(currentUser);
            } else {
                navigate("/login"); // redirect if not logged in
            }
        });
        return () => unsubscribe();
    }, [navigate]);

    // Fetch product data if updating
    useEffect(() => {
        if (id) {
            fetch(`http://localhost:3000/product/${id}`)
                .then((res) => res.json())
                .then((data) => setFormData(data))
                .catch((err) => console.log(err));
        }
    }, [id]);

    function handleChange(e) {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    function handleSubmit(e) {
        e.preventDefault();
        setLoading(true);

        const productData = { ...formData, price: Number(formData.price) };
        const url = id
            ? `http://localhost:3000/product/${id}`
            : "http://localhost:3000/product";
        const method = id ? "PUT" : "POST";

        fetch(url, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(productData),
        })
            .then((res) => res.json())
            .then(() => {
                setSuccess(id ? "Product Updated ✅" : "Product Added ✅");
                setLoading(false);

                if (!id) setFormData({ title: "", price: "", img: "" });

                setTimeout(() => navigate("/Product"), 1500);
            })
            .catch((err) => {
                console.log(err);
                setLoading(false);
            });
    }

    // Wait until auth state is determined
    if (!user) return null;

    return (
        <div className="min-h-[90vh] flex justify-center items-center bg-gradient-to-r from-gray-900 to-gray-800">
            <form
                onSubmit={handleSubmit}
                className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl flex flex-col gap-5 w-[380px] text-white border border-white/20"
            >
                <h1 className="text-2xl font-bold text-center">
                    {id ? "Update Product ✏️" : "Add Product ➕"}
                </h1>

                {success && (
                    <p className="text-green-400 text-center font-semibold animate-pulse">
                        {success}
                    </p>
                )}

                <input
                    type="text"
                    name="title"
                    placeholder="Product Title"
                    value={formData.title}
                    onChange={handleChange}
                    className="bg-white/20 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition"
                    required
                />

                <input
                    type="number"
                    name="price"
                    placeholder="Product Price"
                    value={formData.price}
                    onChange={handleChange}
                    className="bg-white/20 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition"
                    required
                />

                <input
                    type="text"
                    name="img"
                    placeholder="Image URL"
                    value={formData.img}
                    onChange={handleChange}
                    className="bg-white/20 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition"
                    required
                />

                {formData.img && (
                    <img
                        src={formData.img}
                        alt="preview"
                        className="h-32 object-cover rounded-lg shadow-md transition hover:scale-105"
                    />
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 py-3 rounded-lg font-semibold hover:bg-blue-700 hover:scale-105 active:scale-95 transition-all duration-300 disabled:opacity-50"
                >
                    {loading
                        ? "Processing..."
                        : id
                            ? "Update Product"
                            : "Add Product"}
                </button>
            </form>
        </div>
    );
}

export default AddProduct;