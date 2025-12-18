import React from "react";
import CartItem from "./CartItem";

const Cart = ({ cart = [], onUpdateQuantity, onRemove, total = 0 }) => {
  if (!cart.length) {
    return (
      <div className="h-lg flex items-center justify-center text-gray-400">
        There is nothing to show here 🛒
      </div>
    );
  }

  return (
    <div className="h-3xl bg-zinc-900 text-white rounded-xl p-4 flex flex-col">
      {/* Header */}
      <h2 className="text-xl font-semibold mb-4 border-b border-zinc-700 pb-2">
        Shopping Cart
      </h2>

      {/* Cart Items */}
      <div className="flex flex-col gap-3 flex-1 overflow-y-auto">
        {cart.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onUpdateQuantity={onUpdateQuantity}
            onRemove={onRemove}
          />
        ))}
      </div>

      {/* Total Section */}
      <div className="mt-4 pt-4 border-t border-zinc-700">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-lg font-medium">Total</h3>
          <span className="text-green-400 font-bold text-lg">
            ${Number(total).toFixed(2)}
          </span>
        </div>

        <button className="w-full bg-green-600 hover:bg-green-700 transition py-2 rounded-lg font-semibold">
          Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
