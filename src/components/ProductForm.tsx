import React, { useState } from "react";
import type { Product } from "../App";

interface Props {
    product: Product;
    onSave: (product: Product) => void;
    onCancel: () => void;
}

const ProductForm: React.FC<Props> = ({ product, onSave, onCancel }) => {
    const [form, setForm] = useState<Product>(product);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: name === "price" || name === "stock" ? Number(value) : value,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.name || !form.price || !form.category) {
            alert("Please fill all required fields.");
            return;
        }
        onSave(form);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
            <div className="bg-white p-6 rounded w-96">
                <h2 className="text-xl font-bold mb-4">
                    {form.id ? "Edit Product" : "Add Product"}
                </h2>
                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                    <input
                        name="name"
                        placeholder="Name *"
                        value={form.name || ""}
                        onChange={handleChange}
                        className="border px-3 py-2 rounded"
                    />
                    <input
                        name="price"
                        type="number"
                        placeholder="Price *"
                        value={form.price || ""}
                        onChange={handleChange}
                        className="border px-3 py-2 rounded"
                    />
                    <input
                        name="category"
                        placeholder="Category *"
                        value={form.category || ""}
                        onChange={handleChange}
                        className="border px-3 py-2 rounded"
                    />
                    <input
                        name="stock"
                        type="number"
                        placeholder="Stock"
                        value={form.stock || ""}
                        onChange={handleChange}
                        className="border px-3 py-2 rounded"
                    />
                    <input
                        name="description"
                        placeholder="Description"
                        value={form.description || ""}
                        onChange={handleChange}
                        className="border px-3 py-2 rounded"
                    />

                    <div className="flex justify-end gap-2 mt-3">
                        <button
                            type="button"
                            onClick={onCancel}
                            className="px-3 py-1 bg-gray-400 text-white rounded"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-3 py-1 bg-green-500 text-white rounded"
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
