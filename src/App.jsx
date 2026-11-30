import { useState } from "react";
import { Guitar } from "./components/Guitar";
import { Header } from "./components/Header";
import { db } from "./data/db";
import { useEffect } from "react";

const MAX_ITEMS = 5
const MIN_ITEMS = 1

function getCartStorage() {
  return JSON.parse(localStorage.getItem("cart-guitar") || [])
}

export function App() {
  const [cart, setCart] = useState(getCartStorage);
  useEffect(() => {
    localStorage.setItem("cart-guitar", JSON.stringify(cart))
  }, [cart]);
  const handleAddToCart = (item) => {
    if (cart.some((guitar) => guitar.id === item.id)) {
      const updatedCart = cart.map((guitar) =>
        guitar.id === item.id && guitar.quantity < MAX_ITEMS
          ? { ...guitar, quantity: guitar.quantity + 1 }
          : guitar,
      );
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };
  const handleRemoveFromCart = (id) => {
    setCart(prevCart => prevCart.filter(guitar => guitar.id !== id))
  }
  const handleIncreaseQuantity = (id) => {
    setCart(prevCart => {
      const updatedCart = prevCart.map(guitar => 
        guitar.id === id && guitar.quantity < MAX_ITEMS
        ? {...guitar, quantity: guitar.quantity + 1}
        : guitar
      )
      return updatedCart
    });
  };
  const handleDecreaseQuantity = (id) => {
    setCart(prevCart => {
      const updatedCart = prevCart.map(guitar => 
        guitar.id === id && guitar.quantity > MIN_ITEMS
        ? {...guitar, quantity: guitar.quantity - 1}
        : guitar
      )
      return updatedCart
    });
  };
  const handleCleanCart = () => setCart([])
  return (
    <>
      <Header
        cart={cart}
        onRemoveFromCart={handleRemoveFromCart} 
        onIncreaseQuantity={handleIncreaseQuantity} 
        onDecreaseQuantity={handleDecreaseQuantity} 
        onCleanCart={handleCleanCart} 
      />
      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>
        <div className="row mt-5">
          {db.map((guitar) => (
            <Guitar
              key={guitar.id}
              guitar={guitar}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </main>

      <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
          <p className="text-white text-center fs-4 mt-4 m-md-0">
            GuitarLA - Todos los derechos Reservados
          </p>
        </div>
      </footer>
    </>
  );
}
