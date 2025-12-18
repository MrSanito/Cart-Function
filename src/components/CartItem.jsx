import React from "react";
import { FaTrash, FaMinus, FaPlus } from "react-icons/fa";

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <div
      className="
      flex items-center justify-between
      bg-zinc-800 border border-zinc-700
      rounded-lg p-3
    "
    >
      {/* Item Info */}
      <div className="flex flex-col gap-1">
        <h3 className="font-medium text-sm">{item.name}</h3>
        <p className="text-green-400 font-semibold">₹{item.price}</p>

        {/* Quantity Controls */}
        <div className="flex items-center gap-2 mt-1">
          <button
            onClick={() =>
              onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))
            }
            className="p-1 bg-zinc-700 hover:bg-zinc-600 rounded"
          >
            <FaMinus size={12} />
          </button>

          <span className="px-2 text-sm">{item.quantity}</span>

          <button
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            className="p-1 bg-zinc-700 hover:bg-zinc-600 rounded"
          >
            <FaPlus size={12} />
          </button>
        </div>
      </div>

      {/* Remove Button */}
      <button
        onClick={() => onRemove(item.id)}
        className="text-red-500 hover:text-red-600 transition"
      >
        <FaTrash />
      </button>
    </div>
  );
};

export default CartItem;
