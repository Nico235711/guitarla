import { Guitar } from "./components/Guitar";
import { Header } from "./components/Header";
import { db } from "./data/db";

export function App() {
  const handleAddToCart = (id) => {
    console.log(id);
  };
  return (
    <>
      <Header />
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
