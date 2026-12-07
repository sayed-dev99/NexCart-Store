import { useEffect, useState } from "react";

import { getProducts } from "../../api/products";

import HomeHero from "../../components/home/HomeHero";
import CategorySection from "../../components/home/CategorySection";
import FeaturedProductsSection from "../../components/home/FeaturedProductsSection";
import WhyChooseUs from "../../components/home/WhyChooseUs";
import HowItWorks from "../../components/home/HowItWorks";
import NewsletterSection from "../../components/home/NewsletterSection";

import "../../styles/home.css";

const extractProducts = (response) => {
  const candidates = [
    response?.products,
    response?.data?.products,
    response?.data,
    response,
  ];

  return candidates.find(Array.isArray) || [];
};

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loadError, setLoadError] = useState("");

  const [isFeaturedLoading, setIsFeaturedLoading] = useState(true);
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const loadHomepageData = async () => {
      const [featuredResult, catalogueResult] = await Promise.allSettled([
        getProducts({ featured: true, limit: 8 }),
        getProducts({ limit: 100 }),
      ]);

      if (!active) return;

      if (featuredResult.status === "fulfilled") {
        setFeaturedProducts(extractProducts(featuredResult.value));
      } else {
        setLoadError((current) =>
          [current, "Unable to load featured products."].filter(Boolean).join(" "),
        );
      }

      if (catalogueResult.status === "fulfilled") {
        const products = extractProducts(catalogueResult.value);

        const categoryMap = new Map();

        products.forEach((product) => {
          const name =
            typeof product.category === "string"
              ? product.category.trim()
              : product.category?.name?.trim();

          if (!name) return;

          categoryMap.set(name, (categoryMap.get(name) || 0) + 1);
        });

        setCategories(
          Array.from(categoryMap, ([name, count]) => ({
            name,
            count,
          })),
        );
      } else {
        setLoadError((current) =>
          [current, "Unable to load product categories."].filter(Boolean).join(" "),
        );
      }

      setIsFeaturedLoading(false);
      setIsCategoriesLoading(false);
    };

    loadHomepageData();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="nc-homepage overflow-hidden">
      <HomeHero />

      {loadError && (
        <div role="alert" className="mx-auto my-6 max-w-7xl rounded-xl border border-rose-500/30 bg-rose-500/10 p-5 text-[var(--nc-text-primary)]">
          <p>{loadError} Please check your connection and try again.</p>
          <button type="button" onClick={() => window.location.reload()}
            className="mt-3 rounded-lg bg-[var(--nc-primary)] px-4 py-2 font-bold text-white">
            Try again
          </button>
        </div>
      )}

      <CategorySection
        categories={categories}
        isLoading={isCategoriesLoading}
      />

      <FeaturedProductsSection
        products={featuredProducts}
        isLoading={isFeaturedLoading}
      />

      <WhyChooseUs />

      <HowItWorks />

      <NewsletterSection />
    </div>
  );
};

export default HomePage;
