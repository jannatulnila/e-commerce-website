"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const BrandManager = () => {
  const [brands, setBrands] = useState([]);
  const [data, setData] = useState({ name: "" });
  const [imageBase64, setImageBase64] = useState(null);
  const [editingId, setEditingId] = useState(null);

  // Fetch categories
  const fetchBrands = async () => {
    try {
      const res = await fetch("/api/brands");
      const result = await res.json();
      setBrands(result);
    } catch (err) {
      toast.error("Failed to load brands");
    }
  };

  useEffect(() => {
  const fetchBrands = async () => {
    try {
      const res = await fetch("/api/brands"); // or your endpoint
      const data = await res.json();
      

      // Only set brands if data is an array
      if (Array.isArray(data)) {
        setBrands(data);
      } else {
        console.error("Expected array but got:", data);
        setBrands([]); // fallback
      }
    } catch (err) {
      console.error("Failed to fetch brands", err);
    }
  };

  fetchBrands();
}, []);




  // Handle input changes
  const handleData = (field, value) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  // Handle image upload
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => setImageBase64(reader.result);
    reader.readAsDataURL(file);
  };

  // Handle submit
  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!data.name) return toast.error("Name is required");
  if (!imageBase64) return toast.error("Image is required");

  try {
    // Upload to ImgBB
    const base64 = imageBase64.replace(/^data:image\/[a-z]+;base64,/, "");
    const formData = new FormData();
    formData.append("key", process.env.NEXT_PUBLIC_IMGBB_API_KEY); // Make sure it's set in .env.local
    formData.append("image", base64);

    const imgRes = await fetch("https://api.imgbb.com/1/upload", {
      method: "POST",
      body: formData,
    });

    const imgData = await imgRes.json();
    if (!imgData.success) {
      toast.error("Image upload to ImgBB failed.");
      return;
    }

    const payload = {
      name: data.name,
      imageBase64: imgData.data.url, // ✅ actual image URL from ImgBB
      ...(editingId && { id: editingId }),
    };

    const res = await fetch("/api/brands" + (editingId ? `/${editingId}` : ""), {
      method: editingId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = await res.json();

    if (!res.ok) throw new Error(result.error || "Something went wrong");

    toast.success(editingId ? "Updated successfully" : "Created successfully");
    setData({ name: "" });
    setImageBase64(null);
    setEditingId(null);
    fetchBrands();
  } catch (err) {
    toast.error(err.message);
    console.error("Brand submission failed:", err);
  }
};


  // Handle edit
  const handleEdit = (cat) => {
    setData({ name: cat.name });
    setImageBase64(cat.image);
    setEditingId(cat._id);
  };

  // Handle delete
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this category?")) return;

    try {
      const res = await fetch(`/api/brands/${id}`, {
        method: "DELETE",
      });

      const result = await res.json();

      if (!res.ok) throw new Error(result.error || "Delete failed");

      toast.success("Brands deleted");
      fetchBrands();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Brand Manager</h2>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded shadow-md w-full max-w-lg mb-8"
        style={{ height: "280px" }}
      >
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">Name</label>
          <input
            type="text"
            value={data.name}
            onChange={(e) => handleData("name", e.target.value)}
            className="mt-1 block w-full border rounded p-2"
            placeholder="Brand Name"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImage}
            className="mt-1 w-full py-2 rounded border border-black text-gray-400 "
          />
          {imageBase64 && (
            <img src={imageBase64} alt="Preview" className="w-24 mt-2 rounded " />
          )}
        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded w-full"
        >
          {editingId ? "Update Brand" : "Add Brand"}
        </button>
      </form>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white  rounded">
          <thead>
            <tr className="bg-gray-200 text-left gap-4">
              <th className="px-4 py-2 ">#</th>
              <th className="px-4 py-2 ">Name</th>
              <th className="px-4 py-2 ">Image</th>
              <th className="px-4 py-2 ">Actions</th>
            </tr>
          </thead>
          <tbody>
            {brands.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center py-4">
                  No Brands found.
                </td>
              </tr>
            ) : (
              brands.map((cat, index) => (
                <tr key={cat._id} className="">
                  <td className="px-4 py-2 ">{index + 1}</td>
                  <td className="px-4 py-2 ">{cat.name}</td>
                  <td className="px-4 py-2 ">
                    {cat.image && <img src={cat.image} alt={cat.name} className=" h-10 object-cover " />}
                  </td>
                  <td className="px-4 py-2 ">
                    <button
                      onClick={() => handleEdit(cat)}
                      className="text-blue-600 hover:underline mr-4"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(cat._id)}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BrandManager;
