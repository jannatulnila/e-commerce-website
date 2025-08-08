"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { MdModeEdit, MdOutlineDelete } from "react-icons/md";
import { useRouter } from "next/navigation";


export default function ListView() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [pageLimit, setPageLimit] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Failed to fetch products:", err));
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this product?");
    if (!confirmDelete) return;

    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      let data;
      try {
        data = await res.json();
      } catch (err) {
        data = null;
      }

      if (res.ok) {
        setProducts((prev) => prev.filter((item) => item._id !== id));
        alert("Deleted successfully!");
      } else {
        alert(data?.error || "Failed to delete product");
      }
    } catch (err) {
      console.error("Delete error:", err);
      alert("Something went wrong");
    }
  };

  // Pagination logic
  const totalPages = Math.ceil(products.length / pageLimit);
  const startIdx = (currentPage - 1) * pageLimit;
  const paginatedProducts = products.slice(startIdx, startIdx + pageLimit);

  // Reset to page 1 when limit changes
  useEffect(() => {
    setCurrentPage(1);
  }, [pageLimit]);



  const handleEdit = (id) => {
    console.log("Edit clicked for ID:", id);
    router.push(`/admin/products/form?id=${id}`);
  };

  return (
    <div className="flex-1 flex flex-col gap-3 md:pr-5 md:px-0 px-5 overflow-x-auto rounded-xl w-full">
      <table className="border-separate border-spacing-y-3">
        <thead>
          <tr>
            <th className="font-semibold border-y bg-white px-4 py-3">No</th>
            <th className="px-3 py-2 font-semibold border-y bg-white">Image</th>
            <th className="px-3 py-2 font-semibold border-y bg-white text-left">Title</th>
            <th className="px-3 py-2 font-semibold border-y bg-white text-left">Price</th>
            <th className="px-3 py-2 font-semibold border-y bg-white text-left">Stock</th>
            <th className="px-3 py-2 font-semibold border-y bg-white text-left">Orders</th>
            <th className="px-3 py-2 font-semibold border-y bg-white text-left">Status</th>
            <th className="px-3 py-2 font-semibold border-y bg-white text-left">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-100">
          {paginatedProducts.length > 0 ? (
            paginatedProducts.map((item, index) => (
              <tr key={item._id} className="hover:bg-gray-50">
                <td className="px-3 py-2">{startIdx + index + 1}</td>
                <td className="px-3 py-2">
                  <div className="relative w-10 h-10">
                    <Image
                      src={item.image || "/no-image.jpg"}
                      alt={item.title}
                      fill
                      className="object-cover rounded"
                      sizes="40px"
                    />
                  </div>
                </td>
                <td className="px-3 py-2 font-medium whitespace-nowrap">{item.title} {item?.isFeatured && <span className="ml-2 bg-gradient-to-tr from-sky-500 to-indigo-500 rounded-xl text-white text-xs p-1">Featured</span>}</td>
                <td className="px-3 py-2 font-medium whitespace-nowrap">
                  {item?.salePrice < item?.price && (
                    <span className="text-xs text-gray-500 line-through mr-1">${item.price}</span>
                  )}
                  ${item.salePrice}
                </td>
                <td className="px-3 py-2 font-medium">{item.stock}</td>
                <td className="px-3 py-2 font-medium">{item.orders ?? 0}</td>
                <td className="px-3 py-2 font-medium">
                  <div className="flex">
                    {(item.stock - (item.orders ?? 0)) > 0 ? (
                      <div className="px-2 py-1 text-sm text-green-500 bg-green-100 font-bold rounded-md">Available</div>
                    ) : (
                      <div className="px-2 py-1 text-sm text-red-500 bg-red-100 rounded-md">Out Of Stock</div>
                    )}
                  </div>
                </td>
                <td className="px-3 py-2 text-center">
                  <div className="flex justify-center gap-3">
                    <button
                      onClick={() => handleEdit(item._id)}
                      className="text-gray-600 transition-colors"
                      title="Edit"
                    >
                      <MdModeEdit size={20} />
                    </button>
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="text-red-600 hover:text-red-800 transition-colors"
                      title="Delete"
                    >
                      <MdOutlineDelete size={20} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" className="text-center w-full text-gray-400 py-4">
                No products found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Pagination Controls */}
      {products.length > 0 && (
        <div className="flex justify-between items-center text-sm py-3">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="bg-gray-200 border border-gray-300 text-gray-700 px-3 py-2 rounded-lg disabled:opacity-50"
          >
            Previous
          </button>

          <div className="flex items-center gap-2">
            <label htmlFor="perpage" className="text-gray-700 font-medium">Items per page:</label>
            <select
              value={pageLimit}
              onChange={(e) => setPageLimit(Number(e.target.value))}
              className="px-4 border rounded-xl"
              name="perpage"
              id="perpage"
            >
              <option value={3}>3 Items</option>
              <option value={5}>5 Items</option>
              <option value={10}>10 Items</option>
              <option value={20}>20 Items</option>
              <option value={100}>100 Items</option>
            </select>
          </div>

          <button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="bg-gray-200 border border-gray-300 text-gray-700 px-3 py-2 rounded-lg disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
