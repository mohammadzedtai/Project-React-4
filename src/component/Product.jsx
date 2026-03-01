import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";

function Product() {
    const [page, setPage] = useState(1);
    const [product, setProduct] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(false);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    function showData() {
        setLoading(true);
        fetch(`http://localhost:3000/product?_page=${page}&_limit=4`)
            .then((res) => {
                const total = res.headers.get("x-total-count");
                setTotalPages(Math.ceil(total / 4));
                return res.json();
            })
            .then((data) => {
                setProduct(data);
                setLoading(false);
            })
            .catch((err) => {
                console.log(err);
                setLoading(false);
            });
    }

    function handleDelete(id) {
        fetch(`http://localhost:3000/product/${id}`, {
            method: "DELETE",
        }).then(() => {
            setProduct(product.filter((el) => el.id !== id));
        });
    }

    useEffect(() => {
        showData();
    }, [page]);


    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });

        return () => unsubscribe();
    }, []);

    return (
        <div className="min-h-[90vh] w-full flex flex-col items-center gap-14 py-10 bg-gray-900">

            {/* Loading */}
            {loading && <p className="text-lg font-semibold text-white">Loading...</p>}

            {/* Product Cards */}
            <div className="flex justify-center items-center gap-10 flex-wrap">
                {product.map((el) => (
                    <div
                        key={el.id}
                        className="w-[250px] h-[400px] bg-gray-800 rounded-2xl shadow-lg border border-gray-700 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
                    >
                        <div className="h-[60%] w-full overflow-hidden">
                            <img
                                className="h-full w-full object-contain transition-transform duration-500 hover:scale-110"
                                src={el.img}
                                alt=""
                            />
                        </div>

                        <div className="p-4 flex flex-col gap-2">
                            <h1 className="font-bold text-lg text-white">{el.title}</h1>
                            <p className="text-gray-300 text-sm font-semibold">₹{el.price}</p>

                            {
                                user ? (

                                    <div className="flex gap-2 mt-3">
                                        <button
                                            onClick={() => navigate(`/edit/${el.id}`)}
                                            className="flex-1 bg-blue-600 text-white py-1 rounded-lg hover:bg-blue-700 transition-all duration-300 hover:scale-105 active:scale-95"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(el.id)}
                                            className="flex-1 bg-red-600 text-white py-1 rounded-lg hover:bg-red-700 transition-all duration-300 hover:scale-105 active:scale-95"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                ) : (
                                    <p></p>
                                )
                            }
                        </div>
                    </div>
                ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center gap-6 bg-gray-800 px-8 py-4 rounded-2xl shadow-md">
                <button
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1}
                    className="px-5 py-2 bg-gray-700 rounded-lg hover:bg-gray-600 hover:text-white transition disabled:opacity-40"
                >
                    ← Prev
                </button>

                <span className="font-semibold text-lg text-white">
                    Page {page} of {totalPages}
                </span>

                <button
                    onClick={() => setPage(page + 1)}
                    disabled={page === totalPages}
                    className="px-5 py-2 bg-gray-700 rounded-lg hover:bg-gray-600 hover:text-white transition disabled:opacity-40"
                >
                    Next →
                </button>
            </div>
        </div>
    );
}

export default Product;