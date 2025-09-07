import React, { useState, useMemo, useEffect } from "react";
import productsData from "./data/products.json";
import ProductTable from "./components/ProductTable";
import ProductCards from "./components/ProductCards";
import Pagination from "./components/Pagination";
import ProductForm from "./components/ProductForm";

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

  // Debounced search
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
      setCurrentPage(1);
    }, 500);
    return () => clearTimeout(handler);
  }, [search]);

  // Filtered products
  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [products, debouncedSearch]);

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Add or update product
  const handleSave = (product: Product) => {
    if (product.id) {
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? product : p))
      );
    } else {
      const newProduct: Product = {
        ...product,
        id: products.length + 1,
        createdAt: new Date().toISOString(),
        isActive: true,
        tags: product.tags || [],
      };
      setProducts((prev) => [...prev, newProduct]);
    }
    setEditingProduct(null);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 min-h-screen relative">
      {/* Header */}
      <h1 className="text-3xl sm:text-4xl font-extrabold mb-6 text-blue-600 text-center sm:text-left">
        Product Management
      </h1>

      {/* Search */}
      <input
        type="text"
        placeholder="🔍 Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border border-gray-300 px-4 py-2 rounded-lg mb-6 w-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-200"
      />

      {/* Toggle View + Add Product */}
      <div className="flex flex-wrap gap-3 mb-6 items-center">
        <button
          className={`px-5 py-2 rounded-lg shadow-md transition duration-200 ${view === "table"
              ? "bg-blue-600 text-white hover:bg-blue-700"
              : "bg-white border border-gray-300 hover:bg-gray-100"
            }`}
          onClick={() => setView("table")}
        >
          📋 Table View
        </button>
        <button
          className={`px-5 py-2 rounded-lg shadow-md transition duration-200 ${view === "card"
              ? "bg-blue-600 text-white hover:bg-blue-700"
              : "bg-white border border-gray-300 hover:bg-gray-100"
            }`}
          onClick={() => setView("card")}
        >
          🗂 Card View
        </button>
        <button
          className="ml-auto px-5 py-2 rounded-lg bg-green-500 text-white shadow-md hover:bg-green-600 transition duration-200"
          onClick={() => setEditingProduct({} as Product)}
        >
          ➕ Add Product
        </button>
      </div>

      {/* Background Content (dimmed when modal open) */}
      <div
        className={`transition-all duration-300 ${editingProduct ? "opacity-30 pointer-events-none select-none" : ""
          }`}
      >
        {/* Product Display */}
        <div className="bg-white rounded-lg shadow-md p-4">
          {view === "table" ? (
            <ProductTable products={paginatedProducts} onEdit={setEditingProduct} />
          ) : (
            <ProductCards products={paginatedProducts} onEdit={setEditingProduct} />
          )}
        </div>

        {/* Pagination */}
        <div className="mt-6 flex justify-center">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>

      {/* Form Modal */}
      {editingProduct && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <ProductForm
            product={editingProduct}
            onSave={handleSave}
            onCancel={() => setEditingProduct(null)}
          />
        </div>
      )}
    </div>
  );
};

export default App;
