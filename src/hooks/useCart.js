import { useState, useEffect , useMemo} from "react";

export function useCart() {
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.log("failed to load Local Storage Cart value item", error);
      return [];
    }
  });

  // persist cart to local storage

  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(cart));
    } catch (error) {
      console.log("failed to save cart from local storage", error);
    }
  }, [cart]);

  // sync across tabs

  useEffect(() => {
    const handleStorage = (e) => {


        if(e.key === "cart"){
            try {
                const newCart = JSON.parse(e.newValue || "[]")
                setCart(newCart)
                
            } catch (error) {
                console.error("failed to parse cart from localstorage", error)
            }
        }

    };

    window.addEventListener("storage", handleStorage)

    return () => (

      window.removeEventListener("storage", handleStorage)
    
  );
  }, []);


  const onAddToCart = (product)=>{
    setCart(currentCart => {
      const existingItem = currentCart.find(item => item.id==  product.id)
      if(existingItem){
        return currentCart.map(item => item.id === product.id ? {...item, quantity: item.quantity+1} : item)

      }
      return [...currentCart , {...product, quantity: 1}]
    })
  }
 
  const removeFromCard = (productId)=> {
    setCart(currentCart => currentCart.filter(item => item.id != productId))

  }

  const updateQuantity = (productId, quantity)=> {
    if(quantity < 1) return 
    setCart(currentCart => currentCart.map(item => item.id === productId ? {...item, quantity} : item))
  }


  const total = useMemo(() => {
    return Number (
      cart.reduce ((sum, item)=> {
        const itemTotal = item.price* (item.quantity || 0);
        return sum + itemTotal;
      }, 0).toFixed(2)
    )
  }, [cart])

  return { cart, onAddToCart, removeFromCard, updateQuantity, total };


}
