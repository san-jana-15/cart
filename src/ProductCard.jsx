import React from "react";

export default function ProductCard({ product, onAddToCart, isInCart }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col">
      <div className="flex-1 flex items-center justify-center p-4">
        <img src={product.image} alt={product.title} className="max-h-36 object-contain" />
      </div>
      <h3 className="mt-4 text-sm font-medium text-gray-800 line-clamp-2">{product.title}</h3>
      <p className="mt-2 font-semibold">${product.price.toFixed(2)}</p>
      <div className="mt-4">
        <button
          onClick={() => onAddToCart(product)}
          className={`w-full px-3 py-2 rounded-md text-white font-medium ${
            isInCart ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
          }`}
          disabled={isInCart}
        >
          {isInCart ? "Added" : "Add to cart"}
        </button>
      </div>
    </div>
  );
}
