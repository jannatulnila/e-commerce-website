"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { MdModeEdit, MdOutlineDelete } from "react-icons/md";

const imgbbApiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;

const CategoryManager = () => {
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState(null);
  const [data, setData] = useState({ name: "", slug: "" });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/categories");
      const json = await res.json();
      setCategories(json);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleData = (key, value) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const resetForm = () => {
    setData({ name: "", slug: "" });
    setImage(null);
    setEditingId(null);
  };

  // Upload image to ImgBB, returns image URL string
  const uploadToImgBB = async (imageFile) => {
    if (!imageFile) return null;

    const formData = new FormData();
    formData.append("key", imgbbApiKey);
    formData.append("image", imageFile);

    try {
      const res = await fetch("https://api.imgbb.com/1/upload", {
        method: "POST",
        body: formData,
      });
      const result = await res.json();
      if (result.success) {
        return result.data.url;
      } else {
        throw new Error("ImgBB upload failed");
      }
    } catch (error) {
      console.error("Image upload failed:", error);
      throw error;
    }
  };

  // Handle create or update category
  const handleSubmit = async () => {
    if (!data.name.trim() || !data.slug.trim()) {
      alert("All fields are required!");
      return;
    }

    setLoading(true);
    try {
      let imageUrl = null;
      if (image) {
        imageUrl = await uploadToImgBB(image);
      }

      const payload = {
        name: data.name.trim(),
        slug: data.slug.trim(),
        ...(imageUrl && { image: imageUrl }),
        ...(editingId && { id: editingId }),
      };

      const res = await fetch(`/api/categories${editingId ? `/${editingId}` : ""}`, {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      setLoading(false);

      if (res.ok) {
        toast.success(editingId ? "Category updated!" : "Category created!");
        resetForm();
        fetchCategories();
      } else {
        alert(result.error || "Operation failed.");
      }
    } catch (error) {
      setLoading(false);
      toast.error("Image upload or category operation failed.");
      console.error(error);
    }
  };

  const handleEdit = (cat) => {
    setData({ name: cat.name, slug: cat.slug });
    setImage(null);
    setEditingId(cat._id);
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this category?")) return;

    try {
      const res = await fetch(`/api/categories/${id}`, { method: "DELETE" });
      const result = await res.json();

      if (res.ok) {
        toast.success("Category deleted.");
        fetchCategories();
      } else {
        alert(result.error || "Failed to delete.");
      }
    } catch (error) {
      alert("Delete failed");
      console.error(error);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex flex-col gap-6">
        {/* FORM */}
        <div className="bg-white rounded-xl p-5 shadow h-[400px] overflow-y-auto mt-2">
          <h1 className="font-semibold text-xl mb-3">
            {editingId ? "Edit Category" : "Create Category"}
          </h1>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
            className="flex flex-col gap-4"
          >
            {/* Image */}
            <div>
              <label className="text-sm font-medium text-gray-600">
                Image {editingId ? "(optional)" : <span className="text-red-500">*</span>}
              </label>
              {image && (
                <img
                  src={URL.createObjectURL(image)}
                  className="h-20 mt-2 rounded"
                  alt="Preview"
                />
              )}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files?.[0])}
                className="border p-2 rounded mt-2 w-full"
              />
            </div>

            {/* Name */}
            <div>
              <label className="text-sm font-medium text-gray-600">Name</label>
              <input
                type="text"
                value={data.name}
                onChange={(e) => handleData("name", e.target.value)}
                className="border p-2 rounded w-full"
              />
            </div>

            {/* Slug */}
            <div>
              <label className="text-sm font-medium text-gray-600">Slug</label>
              <input
                type="text"
                value={data.slug}
                onChange={(e) => handleData("slug", e.target.value)}
                className="border p-2 rounded w-full"
              />
            </div>

            <div className="flex items-center gap-4">
              <button
                type="submit"
                disabled={loading}
                className="bg-gradient-to-t from-sky-500 to-indigo-500 w-full text-white rounded px-4 py-2 hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? "Processing..." : editingId ? "Update" : "Create"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-sm text-gray-600 underline"
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        </div>

        {/* CATEGORY LIST */}
        <div className="overflow-x-auto bg-white mt-2 rounded-xl shadow p-4">
          <h2 className="text-2xl font-semibold mb-4">All Categories</h2>
          {error ? (
            <p className="text-red-500">Error: {error}</p>
          ) : categories.length === 0 ? (
            <p>No categories found.</p>
          ) : (
            <table className="min-w-full text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2 text-left">No</th>
                  <th className="px-4 py-2 text-left">Name</th>
                  <th className="px-4 py-2 text-left">Slug</th>
                  <th className="px-4 py-2 text-left">Image</th>
                  <th className="px-4 py-2 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((cat, index) => (
                  <tr key={cat._id} className="hover:bg-gray-50 transition duration-150">
                    <td className="px-4 py-2">{index + 1}</td>
                    <td className="px-4 py-2">{cat.name}</td>
                    <td className="px-4 py-2">{cat.slug || "-"}</td>
                    <td className="px-4 py-2">
                      {cat.image ? (
                        <img
                          src={cat.image}
                          alt={cat.name}
                          className="w-10 h-10 object-cover rounded"
                        />
                      ) : (
                        "No Image"
                      )}
                    </td>
                    <td className="px-4 py-2 flex items-center gap-2">
                      <button
                        onClick={() => handleEdit(cat)}
                        className="bg-gray-300 hover:bg-gray-400 text-black rounded p-1"
                      >
                        <MdModeEdit />
                      </button>
                      <button
                        onClick={() => handleDelete(cat._id)}
                        className="bg-red-300 hover:bg-red-400 text-black rounded p-1"
                      >
                        <MdOutlineDelete />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryManager;
