import React from "react";
import { FaShoppingCart } from "react-icons/fa";

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div
      className=" iti    flex flex-col justify-between
      w-[32%]
      bg-zinc-900 text-white
      p-4 rounded-xl
      shadow-md
      hover:scale-[1.02] transition"
    >
      {/* Product Image Placeholder - Optional but recommended */}
      <div className="h-48 bg-slate-800 flex items-center justify-center">
        <span className="text-slate-500">Image</span>
      </div>

      <div className="p-5 space-y-4">
        <div>
          <h3 className="text-lg font-semibold tracking-tight group-hover:text-blue-400 transition-colors">
            {product.name}
          </h3>
          <p className="text-2xl font-bold text-blue-500">${product.price}</p>
        </div>

        <button
          onClick={() => onAddToCart(product)}
          className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2.5 px-4 rounded-lg font-medium transition-colors active:scale-95"
        >
          <FaShoppingCart size={18} />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
