import React, { useState, useEffect } from "react";
import type { Product } from "../App";

interface Props {
    product: Product;
    onSave: (product: Product) => void;
    onCancel: () => void;
}

const ProductForm: React.FC<Props> = ({ product, onSave, onCancel }) => {
    const [form, setForm] = useState<Product>(product);
    const [isValid, setIsValid] = useState(false);

    useEffect(() => {
        const valid =
            !!form.name &&
            form.price !== undefined &&
            form.price !== null &&
            form.price > 0 &&
            !!form.category;
        setIsValid(valid);
    }, [form]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: name === "price" || name === "stock" ? Number(value) : value,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!isValid) return;
        onSave(form);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-xl w-96 shadow-lg">
                <h2 className="text-xl font-bold mb-4 text-blue-600">
                    {form.id ? "Edit Product" : "Add Product"}
                </h2>
                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                    <input
                        name="name"
                        placeholder="Name *"
                        value={form.name || ""}
                        onChange={handleChange}
                        className="border px-4 py-2 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400"
                    />
                    <input
                        name="price"
                        type="number"
                        placeholder="Price *"
                        value={form.price || ""}
                        onChange={handleChange}
                        className="border px-4 py-2 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400"
                    />
                    <input
                        name="category"
                        placeholder="Category *"
                        value={form.category || ""}
                        onChange={handleChange}
                        className="border px-4 py-2 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400"
                    />
                    <input
                        name="stock"
                        type="number"
                        placeholder="Stock"
                        value={form.stock || ""}
                        onChange={handleChange}
                        className="border px-4 py-2 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400"
                    />
                    <input
                        name="description"
                        placeholder="Description"
                        value={form.description || ""}
                        onChange={handleChange}
                        className="border px-4 py-2 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400"
                    />

                    <div className="flex justify-end gap-3 mt-3">
                        <button
                            type="button"
                            onClick={onCancel}
                            className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={!isValid}
                            className={`px-4 py-2 rounded-lg text-white ${isValid
                                    ? "bg-green-500 hover:bg-green-600"
                                    : "bg-green-300 cursor-not-allowed"
                                }`}
                        >
                            Save
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProductForm;
