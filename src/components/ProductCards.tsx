import React from "react";
import type { Product } from "../App";

interface Props {
    products: Product[];
    onEdit: (product: Product) => void;
}

const ProductCards: React.FC<Props> = ({ products, onEdit }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {products.map((p) => (
                <div
                    key={p.id}
                    className="border rounded-xl p-5 shadow hover:shadow-lg transition bg-white"
                >
                    <h3 className="font-bold text-lg text-blue-700">{p.name}</h3>
                    <p className="text-green-600 font-semibold">₹{p.price}</p>
                    <p className="text-sm text-gray-600">{p.category}</p>
                    <p className="text-sm">Stock: {p.stock}</p>
                    <button
                        onClick={() => onEdit(p)}
                        className="mt-3 px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
                    >
                        ✏️ Edit
                    </button>
                </div>
            ))}
        </div>
    );
};

export default ProductCards;
