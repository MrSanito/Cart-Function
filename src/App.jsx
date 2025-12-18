import "./App.css";
import { useCart } from "./hooks/useCart";
import {products} from "./data/Products.js"
import ProductCard from "./components/ProductCard.jsx"
import Cart from "./components/Cart.jsx"
function App() {
  const { cart,onAddToCart, removeFromCard, updateQuantity, total } = useCart();

  return (
    <>
      <div className="app bg-black">
        <header className="text-3xl font-bold bg-black/80 text-white py-5 px-3">
          <h1>Shopping Cart</h1>
        </header>

        <div className="flex">
          <main className="flex flex-wrap gap-4 md:basis-[60%]">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
              />
            ))}
          </main>

          <div>
            <Cart
              cart={cart}
              onUpdateQuantity={updateQuantity}
              onRemove={removeFromCard}
              total={total}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
