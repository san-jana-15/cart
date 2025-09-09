import React from "react";

export default function CartModal({ isOpen, onClose, cartItems, onRemove }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white w-full max-w-3xl mx-4 rounded-lg shadow-lg overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <h2 className="text-lg font-semibold">Cart ({cartItems.length})</h2>
          <button onClick={onClose} className="text-gray-600 hover:text-gray-900">Close</button>
        </div>

        <div className="p-4 max-h-[60vh] overflow-auto">
          {cartItems.length === 0 ? (
            <p className="text-center text-gray-500">Your cart is empty.</p>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center gap-4 border rounded p-3">
                  <img src={item.image} alt={item.title} className="w-16 h-16 object-contain" />
                  <div className="flex-1">
                    <h3 className="font-medium text-sm line-clamp-2">{item.title}</h3>
                    <p className="text-sm text-gray-600">${item.price.toFixed(2)}</p>
                  </div>
                  <div>
                    <button
                      onClick={() => onRemove(item.id)}
                      className="px-3 py-1 text-sm rounded bg-red-600 text-white hover:bg-red-700"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="px-4 py-3 border-t flex items-center justify-between">
          <p className="text-sm">Total items: <strong>{cartItems.length}</strong></p>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
