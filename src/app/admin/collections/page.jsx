"use client";

import { X } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { MdModeEdit, MdOutlineDelete } from "react-icons/md";

const imgbbApiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;

export default function Collections({ params }) {
  const [collections, setCollections] = useState([]);
  const [error, setError] = useState(null);
  const [data, setData] = useState({
    title: "",
    subTitle: "",
    image: "",
    products: [],
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [products, setProducts] = useState([]);

  const id = params.id;

  useEffect(() => {
    fetch("/api/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error("Failed to load products:", err));
  }, []);


  const fetchCollections = async () => {
    try {
      const res = await fetch("/api/collections");
      const json = await res.json();
      setCollections(json);
    } catch (err) {
      setError(err.message);
    }
  };
  useEffect(() => {
    fetchCollections();
  }, []);

  const handleData = (key, value) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const resetForm = () => {
    setData({ name: "", subTitle: "", products: [] });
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
    if (!data.title.trim() || !data.subTitle.trim()) {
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
        title: data.title.trim(),
        subTitle: data.subTitle.trim(),
        ...(imageUrl && { image: imageUrl }),
        ...(editingId && { id: editingId }),
        products: data.products || [],
      };

      const res = await fetch(`/api/collections${editingId ? `/${editingId}` : ""}`, {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      setLoading(false);

      if (res.ok) {
        toast.success(editingId ? "collection updated!" : "collection created!");
        resetForm();
        fetchCollections();
      } else {
        alert(result.error || "Operation failed.");
      }
    } catch (error) {
      setLoading(false);
      toast.error("Image upload or collection operation failed.");
      console.error(error);
    }
  };

  const handleEdit = (coll) => {
    setData({
      title: coll.title,
      subTitle: coll.subTitle,
      products: coll.products || [],
    });
    setImage(null);
    setEditingId(coll._id);
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this collection?")) return;

    try {
      const res = await fetch(`/api/collections/${id}`, { method: "DELETE" });
      const result = await res.json();

      if (res.ok) {
        toast.success("collection deleted.");
        fetchCollections();
      } else {
        alert(result.error || "Failed to delete.");
      }
    } catch (error) {
      toast.error("Delete failed");
      console.error(error);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex flex-col gap-6">
        {/* FORM */}
        <div className="bg-white rounded-xl p-5 shadow h-[400px] overflow-y-auto">
          <h1 className="font-semibold text-center text-xl mb-3">
            {editingId ? "Edit Collection" : "Create Collection"}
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

            {/* title */}
            <div>
              <label className="text-sm font-medium text-gray-600">Title</label>
              <input
                type="text"
                value={data.title || ""}
                onChange={(e) => handleData("title", e.target.value)}
                className="border p-2 rounded w-full"
              />
            </div>


            {/* subTitle */}
            <div>
              <label className="text-sm font-medium text-gray-600">Sub Title</label>
              <input
                type="text"
                value={data.subTitle || ""}
                onChange={(e) => handleData("subTitle", e.target.value)}
                className="border p-2 rounded w-full"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {/* SHOW ONLY SELECTED PRODUCTS */}
              {products
                .filter((product) => data.products?.includes(product._id))
                .map((product, i) => (
                  <div
                    key={i}
                    className="flex gap-3 bg-violet-600 text-white px-4 py-1 rounded-full text-sm"
                  >
                    <h2>{product.title}</h2>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        setData((prevData) => {
                          const updated = prevData.products.filter((id) => id !== product._id);
                          return { ...prevData, products: updated };
                        });
                      }}
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}


            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Select Products</label>
              <select
                type="text"

                onChange={(e) => {
                  const selectedId = e.target.value;
                  setData((prevData) => {
                    const currentList = prevData.products || [];
                    if (currentList.includes(selectedId)) return prevData;
                    return {
                      ...prevData,
                      products: [...currentList, selectedId],
                    };
                  });
                }}
                className="border p-2 rounded w-full"
              >
                <option value="Select Product">selected products</option>
                {products.map((item) => (
                  <option disabled={data.products.includes(item._id)} key={item._id} value={item._id}>
                    {item.title}
                  </option>
                ))}
              </select>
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

        {/* collection LIST */}
        <div className="bg-white rounded-xl p-5 shadow h-[400px] overflow-y-auto">
          <h2 className="text-2xl font-semibold mb-4">All collections</h2>
          {error ? (
            <p className="text-red-500">Error: {error}</p>
          ) : collections.length === 0 ? (
            <p>No collections found.</p>
          ) : (
            <table className="min-w-full text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2 text-left">No</th>
                  <th className="px-4 py-2 text-left">Image</th>
                  <th className="px-4 py-2 text-left">Title</th>
                  <th className="px-4 py-2 text-left">Products</th>
                  <th className="px-4 py-2 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {collections.map((coll, index) => (
                  <tr key={coll._id} className="hover:bg-gray-50 text-center transition duration-150">
                    <td className="px-4 py-2">{index + 1}</td>
                    <td className="px-4 py-2">
                      {coll.image ? (
                        <img
                          src={coll.image}
                          alt={coll.title}
                          className="w-10 h-10 object-cover rounded"
                        />
                      ) : (
                        "No Image"
                      )}
                    </td>
                    <td className="px-4 py-2">{coll.title}</td>
                    <td className="px-4 py-2">{coll?.products?.length}</td>
                    <td className="px-4 py-2 flex justify-center items-center gap-2">
                      <button
                        onClick={() => handleEdit(coll)}
                        className="bg-gray-300 hover:bg-gray-400 text-black rounded p-1"
                      >
                        <MdModeEdit />
                      </button>
                      <button
                        onClick={() => handleDelete(coll._id)}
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


