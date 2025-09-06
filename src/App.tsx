import React, { useState, useMemo, useEffect } from "react";
import productsData from "./data/products.json";
import ProductTable from "./components/ProductTable";
import ProductCards from "./components/ProductCards";
import ProductForm from "./components/ProductForm";
import Pagination from "./components/Pagination";

export type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
  description?: string;
  createdAt: string;
  isActive: boolean;
  tags: string[];
};

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(productsData);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [view, setView] = useState<"table" | "card">("table");
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Debounce search
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
      setCurrentPage(1);
    }, 500);
    return () => clearTimeout(handler);
  }, [search]);

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [products, debouncedSearch]);

  // Paginate
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Add or Update product
  const handleSave = (product: Product) => {
    if (product.id) {
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? product : p))
      );
    } else {
      const newProduct = {
        ...product,
        id: products.length + 1,
        createdAt: new Date().toISOString(),
        isActive: true,
      };
      setProducts((prev) => [...prev, newProduct]);
    }
    setEditingProduct(null);
  };

  return (
    <div className="p-4 font-sans">
      <h1 className="text-2xl font-bold mb-4">Product Management</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border px-3 py-2 rounded mb-4 w-full"
      />

      {/* Toggle view */}
      <div className="flex gap-2 mb-4">
        <button
          className={`px-4 py-2 rounded ${
            view === "table" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
          onClick={() => setView("table")}
        >
          Table View
        </button>
        <button
          className={`px-4 py-2 rounded ${
            view === "card" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
          onClick={() => setView("card")}
        >
          Card View
        </button>
        <button
          className="ml-auto px-4 py-2 rounded bg-green-500 text-white"
          onClick={() => setEditingProduct({} as Product)}
        >
          + Add Product
        </button>
      </div>

      {/* Form Modal */}
      {editingProduct && (
        <ProductForm
          product={editingProduct}
          onSave={handleSave}
          onCancel={() => setEditingProduct(null)}
        />
      )}

      {/* Products */}
      {view === "table" ? (
        <ProductTable
          products={paginatedProducts}
          onEdit={setEditingProduct}
        />
      ) : (
        <ProductCards
          products={paginatedProducts}
          onEdit={setEditingProduct}
        />
      )}

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default App;
