import type { Product } from "@/types/product.type";
import { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "@/components/ProductCard";

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get<Product[]>("https://fakestoreapi.com/products")
      .then((res) => setProducts(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <span className="loading loading-spinner" />;
  if (error) return <p className="text-error">{error}</p>;

  
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          product={p}
        //   onViewDetails={() => console.log("View", p.id)}
        //   onAddToCart={() => console.log("Added", p.id)}
        />
      ))}
    </div>
  );
}
