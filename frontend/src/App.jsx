import { useEffect, useState } from "react";
import {Link} from "react-router-dom"
import { useAuth } from "./context/AuthContext";


// Call API in Frontend :
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

function ProductCard({ p, onAdd}) {
  return (
    <div className="rounded-2xl p-4 bg-[#14161a] shadow hover:shadow-lg">
      <Link to={`/product/${p._id}`}>
        <img
          src={p.image}
          alt=""
          className="w-full h-48 object-cover rounded-xl mb-3"
        /> 
      </Link>

      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-lg">{p.title}</h3>
        <span className="text-sm opacity-80">{p.rating}</span>
      </div>

      <p className="text-sm opacity-80 line-clamp-2 my-1">{p.description}</p>

      <div className="flex items-center justify-between mt-3">
        <span className="text-xl font-bold">{p.price}</span>
        <button
          onClick={() => onAdd(p)}
          className="px-3 py-2 rounded-xl bg-[#1f2937] hover:bg-[#29384d]"
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}

const App = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cart, setCart] = useState(()=> {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : []

  })
  const {user, logout} =useAuth();



  useEffect(() => {
    fetch(`${API_URL}/api/products`)
      .then((r) => r.json())
      .then((data) => setProducts(data))
      .catch(() => setError("Could not load product"))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));

  }, [cart]);


  // Add To Cart Andha BTN ah click panna nadakura Function :
  const addToCart = (p) => {
    // console.log(p)
    setCart(prev => {
      const found = prev.find(i => i._id === p._id);

      if(found)
         return prev.map(i => i._id === p._id ? {...i , qty : i.qty + 1} : i);

     if(!found) 
       return [...prev , {...p , qty:1}];
    })
     
  }

  const total = cart.reduce((sum , i) => sum + i.price * i.qty , 0);





  console.log(products);

  return (
    <div className="max-w-6xl p-4 mx-auto">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">Mini store</h1>

          {user ? (
            <>
              <span>Hello, <b>{user.name}</b></span>
              <button onClick={logout}>Logout</button>
              <Link to="/orders">My Orders</Link>
            </>
          ) : (
            <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
            
            </>
          )}

        <div>
              <div>
                  Cart : <b>{cart.reduce((n,i) => n+ i.qty, 0)} ,  {total}</b>
              </div>
        </div>








      </header>

      {loading && <p>Loding Products</p>}
      {error && <p className="text-red-400">{error}</p>}

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {products.map((p) => (
          <ProductCard key= {p._id} p={p} onAdd={addToCart}/>
        ))}
      </div>
    </div>
  );
};

export default App;
