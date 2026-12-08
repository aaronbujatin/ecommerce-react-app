import type { Product } from "@/types/product.type";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="card bg-base-100 h-full w-full shadow-sm">
      <figure className="aspect-[4/3]">
        <img src={product.imageUrl} alt={product.title} className="h-full w-full object-cover" />
      </figure>
      <div className="card-body gap-2 p-4">
        <h2 className="line-clamp-2 text-sm font-semibold">{product.title}</h2>
        <p className="text-lg font-bold text-primary">
          {new Intl.NumberFormat("en-PH", {
            style: "currency",
            currency: "PHP",
          }).format(product.price)}
        </p>
        <div className="card-actions mt-auto">
          <button className="btn btn-neutral btn-sm" >
            View Details
          </button>
          <button className="btn btn-primary btn-sm" >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
