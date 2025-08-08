"use client"
import {  useEffect, useState } from "react";
import Brands from "./components/Brands";
import Category from "./components/Category";
import Collections from "./components/Collections";
import CustomerReview from "./components/CustomerReview";
import Header from "./components/Header";
import ProductsView from "./components/Products";
import FeaturedProductSlider from "./components/Sliders";
import Footer from "./components/Footer";


export default  function Home() {

    const [products, setProducts] = useState([]);
  const [collections, setCollections] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const [productsRes, collectionsRes, categoriesRes, brandsRes] = await Promise.all([
          fetch("/api/products"),
          fetch("/api/collections"),
          fetch("/api/categories"),
          fetch("/api/brands"),
        ]);

        const [productsData, collectionsData, categoriesData, brandsData] = await Promise.all([
          productsRes.json(),
          collectionsRes.json(),
          categoriesRes.json(),
          brandsRes.json(),
        ]);

        setProducts(productsData);
        setCollections(collectionsData);
        setCategories(categoriesData);
        setBrands(brandsData);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchAllData();
  }, []);

  // const featuredProducts = products.filter(p => p.isFeatured);
  const featuredProducts = Array.isArray(products)
  ? products.filter((p) => p.isFeatured)
  : [];


  return (
    <main className=" w-screen h-screen overflow-x-hidden overflow-y-auto ">
        <Header />
        <FeaturedProductSlider products={featuredProducts} />
        <Collections collection={collections} />
        <Category categories={categories} />
        <ProductsView products={products} />
        <CustomerReview />
        <Brands brands={brands} />
        <Footer />
    </main>

  );
}
