"use client";

import { useEffect, useState } from "react";
import BasicDetails from "./components/BasicDetails";
import Images from "./components/Images";
import Description from "./components/Drescription"; // fixed typo
import { useSearchParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function Page() {
  const [data, setData] = useState({});
  const [featureImage, setFeatureImage] = useState(null);
  const [imageList, setImageList] = useState([]);
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();

  const id = searchParams.get("id");

  useEffect(() => {
    if (id) {
      fetch(`/api/products/${id}`)
        .then((res) => res.json())
        .then((product) => {
          setData(product);
        })
        .catch((err) => {
          console.error("Failed to fetch product:", err);
          alert("Failed to load product data.");
        });
    }
  }, [id]);

  const imgbbApiKey = `${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`;

  const handleData = (key, value) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  // ✅ Fetch existing product data for editing
  useEffect(() => {
    if (id) {
      fetch(`/api/products/${id}`)
        .then((res) => res.json())
        .then((product) => {
          setData(product);
          setFeatureImage(null);
          setImageList([]);
          // You could also optionally set existing images into preview state
        })
        .catch((err) => {
          console.error("Failed to fetch product:", err);
          alert("Failed to load product data.");
        });
    }
  }, [id]);

  // const handleCreate = async () => {
    
  //   setLoading(true);

  //   try {
  //     // 1. Upload feature image to imgbb (if new one selected)
  //     let featureImageUrl = data.image;
  //     if (featureImage) {
  //       const featureForm = new FormData();
  //       featureForm.append("image", featureImage);
  //       const res = await fetch(`https://api.imgbb.com/1/upload?key=${imgbbApiKey}`, {
  //         method: "POST",
  //         body: featureForm,
  //       });
  //       const result = await res.json();
  //       featureImageUrl = result?.data?.url;
  //     }

  //     // 2. Upload new images (if any)
  //     const uploadedImages = [...(data.images || [])];
  //     for (let img of imageList) {
  //       const imageForm = new FormData();
  //       imageForm.append("image", img);
  //       const res = await fetch(`https://api.imgbb.com/1/upload?key=${imgbbApiKey}`, {
  //         method: "POST",
  //         body: imageForm,
  //       });
  //       const result = await res.json();
  //       uploadedImages.push(result?.data?.url);
  //     }

  //     // 3. Prepare final product data
  //     const productData = {
  //       ...data,
  //       image: featureImageUrl,
  //       images: uploadedImages,
  //     };

  //     const method = id ? "PUT" : "POST";
  //     const url = id ? `/api/products/${id}` : `/api/products`;

  //     const res = await fetch(url, {
  //       method,
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify(productData),
  //     });

  //     const result = await res.json();
  //     if (!res.ok) throw new Error(result.error || "Failed to submit");

  //     alert(id ? "Product updated!" : "Product created!");
  //     router.push("/admin/products"); // redirect to product list
  //   } catch (err) {
  //     console.error("Error submitting form:", err);
  //     alert("Error submitting form.");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleCreate = async () => {
  setLoading(true);

  try {
    // 1. Upload feature image to imgbb (if new one selected)
    let featureImageUrl = data.image;
    if (featureImage) {
      const featureForm = new FormData();
      featureForm.append("image", featureImage);

      const res = await fetch(`https://api.imgbb.com/1/upload?key=${imgbbApiKey}`, {
        method: "POST",
        body: featureForm,
      });
      const result = await res.json();

      console.log("Feature image upload response:", result);

      if (!res.ok || !result.data?.url) {
        throw new Error(`Feature image upload failed: ${result.error?.message || JSON.stringify(result)}`);
      }

      featureImageUrl = result.data.url;
    }

    // 2. Upload new images (if any)
    const uploadedImages = [...(data.images || [])];
    for (let img of imageList) {
      const imageForm = new FormData();
      imageForm.append("image", img);

      const res = await fetch(`https://api.imgbb.com/1/upload?key=${imgbbApiKey}`, {
        method: "POST",
        body: imageForm,
      });
      const result = await res.json();

      console.log("Image upload response:", result);

      if (!res.ok || !result.data?.url) {
        throw new Error(`Image upload failed: ${result.error?.message || JSON.stringify(result)}`);
      }

      uploadedImages.push(result.data.url);
    }

    // 3. Prepare final product data
    const productData = {
      ...data,
      image: featureImageUrl,
      images: uploadedImages,
    };

    console.log("Submitting product data:", productData);

    const method = id ? "PUT" : "POST";
    const url = id ? `/api/products/${id}` : `/api/products`;

    const res = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(productData),
    });

    const result = await res.json();
    if (!res.ok) throw new Error(result.error || "Failed to submit");

    alert(id ? "Product updated!" : "Product created!");
    router.push("/admin/products"); // redirect to product list
  } catch (err) {
    console.error("Error submitting form:", err);
    alert("Error submitting form: " + err.message);
  } finally {
    setLoading(false);
  }
};

  const handleUpdate = async () => {
  setLoading(true);

  try {
    // 1. Upload new feature image if selected
    let featureImageUrl = data.image;
    if (featureImage) {
      const featureForm = new FormData();
      featureForm.append("image", featureImage);
      const res = await fetch(`https://api.imgbb.com/1/upload?key=${imgbbApiKey}`, {
        method: "POST",
        body: featureForm,
      });
      const result = await res.json();
      featureImageUrl = result?.data?.url;
    }

    // 2. Upload new images (if any)
    const uploadedImages = [];
    console.log("imagelist", imageList)

    for (let img of imageList) {
      const imageForm = new FormData();
      imageForm.append("image", img);
      const res = await fetch(`https://api.imgbb.com/1/upload?key=${imgbbApiKey}`, {
        method: "POST",
        body: imageForm,
      });
      const result = await res.json();
      uploadedImages.push(result?.data?.url);
    }

    // 3. Prepare updated product data
    const updatedProduct = {
      ...data,
      image: featureImageUrl,
      images: uploadedImages,
      
    };
    console.log("final update product",updatedProduct)

    
    // 4. Send PUT request
    const res = await fetch(`/api/products/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedProduct),
    });

    const result = await res.json();
    if (!res.ok) throw new Error(result.error || "Failed to update");

    toast.success("Product updated!");
    router.push("/admin/products");
  } catch (err) {
    console.error("Update failed:", err);
    toast.error("Failed to update product.");
  } finally {
    setLoading(false);
  }
};
 

  return (
    <form onSubmit={(e)=>{
      e.preventDefault();
      console.log("Form submitted");
      if(id){
        handleUpdate();
       
      }else{
        handleCreate();
      }
    }}
     className="flex flex-col gap-4 p-5">
      <div className="flex justify-between w-full mt-10 items-center">
        <h1 className="text-xl font-semibold">{id ? "Update Product" : "Create New Product"}</h1>
        <button
          type="submit"
          disabled={loading}
          className="bg-gradient-to-t from-sky-500 to-indigo-500 py-2 px-4 rounded-lg disabled:opacity-50"
        >
          {loading ? (id ? "Updating..." : "Creating...") : id ? "Update" : "Create"}
        </button>
      </div>

      <div className="flex-1 flex flex-col md:flex-row gap-5">
        <div className="flex-1 flex">
          <BasicDetails data={data} handleData={handleData} />
        </div>
        <div className="flex-1 flex flex-col gap-5">
          <Images
            data={data}
            featureImage={featureImage}
            setFeatureImage={setFeatureImage}
            imageList={imageList}
            setImageList={setImageList}
          />
          <Description data={data} handleData={handleData} />
        </div>
      </div>
    </form>
  );
}
