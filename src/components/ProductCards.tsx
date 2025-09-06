import React from "react";
import type { Product } from "../App";

interface Props {
    products: Product[];
    onEdit: (product: Product) => void;
}

const ProductCards: React.FC<Props> = ({ products, onEdit }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {products.map((p) => (
                <div key={p.id} className="border rounded p-4 shadow">
                    <h3 className="font-bold">{p.name}</h3>
                    <p>₹{p.price}</p>
                    <p className="text-sm text-gray-600">{p.category}</p>
                    <p className="text-sm">Stock: {p.stock}</p>
                    <button
                        onClick={() => onEdit(p)}
                        className="mt-2 px-3 py-1 bg-yellow-500 text-white rounded"
                    >
                        Edit
                    </button>
                </div>
            ))}
        </div>
    );
};

export default ProductCards;
