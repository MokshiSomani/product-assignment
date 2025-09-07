import React from "react";
import type { Product } from "../App";

interface Props {
    products: Product[];
    onEdit: (product: Product) => void;
}

const ProductTable: React.FC<Props> = ({ products, onEdit }) => {
    return (
        <table className="w-full border border-gray-200 shadow-md rounded-lg overflow-hidden">
            <thead className="bg-blue-100">
                <tr>
                    <th className="border p-3 text-left">Name</th>
                    <th className="border p-3 text-left">Price</th>
                    <th className="border p-3 text-left">Category</th>
                    <th className="border p-3 text-left">Stock</th>
                    <th className="border p-3">Actions</th>
                </tr>
            </thead>
            <tbody>
                {products.map((p) => (
                    <tr key={p.id} className="hover:bg-blue-50">
                        <td className="border p-3 font-medium">{p.name}</td>
                        <td className="border p-3 text-green-600 font-semibold">₹{p.price}</td>
                        <td className="border p-3">{p.category}</td>
                        <td className="border p-3">{p.stock}</td>
                        <td className="border p-3 text-center">
                            <button
                                onClick={() => onEdit(p)}
                                className="px-4 py-1 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
                            >
                                ✏️ Edit
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default ProductTable;
