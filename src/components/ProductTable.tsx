import React from "react";
import type { Product } from "../App";

interface Props {
    products: Product[];
    onEdit: (product: Product) => void;
}

const ProductTable: React.FC<Props> = ({ products, onEdit }) => {
    return (
        <table className="w-full border-collapse border border-gray-300">
            <thead>
                <tr className="bg-gray-100">
                    <th className="border p-2">Name</th>
                    <th className="border p-2">Price</th>
                    <th className="border p-2">Category</th>
                    <th className="border p-2">Stock</th>
                    <th className="border p-2">Actions</th>
                </tr>
            </thead>
            <tbody>
                {products.map((p) => (
                    <tr key={p.id}>
                        <td className="border p-2">{p.name}</td>
                        <td className="border p-2">₹{p.price}</td>
                        <td className="border p-2">{p.category}</td>
                        <td className="border p-2">{p.stock}</td>
                        <td className="border p-2">
                            <button
                                onClick={() => onEdit(p)}
                                className="px-3 py-1 bg-yellow-500 text-white rounded"
                            >
                                Edit
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default ProductTable;
