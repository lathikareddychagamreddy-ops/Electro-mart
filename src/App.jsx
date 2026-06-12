import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
} from "react-router-dom";

import {
  useState,
  useEffect,
  useContext,
} from "react";

import SearchBar from "./SearchBar";
import ProductContainer from "./ProductContainer";

import Categories, {
  Laptops,
  Mobiles,
  Audio,
  Watches,
  Accessories,
  Monitors,
  Cameras,
} from "./Categories";

import products from "./products";
import { CartContext } from "./CartContext";
function ProductDetails() {
  const { id } = useParams();

  const product = products.find(
    (p) => p.id === Number(id)
  );

  const { cart, setCart } = useContext(CartContext);

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  const addToCart = () => {
    setCart([...cart, product]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>{product.name}</h2>

      <img
        src={product.image}
        alt={product.name}
        width="250"
      />

      <p>Price: ₹{product.price}</p>
      <p>Category: {product.category}</p>

      <button onClick={addToCart}>
        Add To Cart
      </button>
    </div>
  );
}
function Home() {
  return (
    <>
      <ProductContainer />
    </>
  );
  
}
function Login() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      alert("All fields are required");
      return;
    }

    localStorage.setItem("user", name);

    alert("Login Successful");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

    function Checkout() {
  return (
    <div className="cart-container">
      <h2>Checkout</h2>

      <input
        type="text"
        placeholder="Full Name"
        style={{ width: "100%", padding: "10px", margin: "10px 0" }}
      />

      <input
        type="text"
        placeholder="Delivery Address"
        style={{ width: "100%", padding: "10px", margin: "10px 0" }}
      />

      <input
        type="tel"
        placeholder="Phone Number"
        style={{ width: "100%", padding: "10px", margin: "10px 0" }}
      />

      <button>
        Place Order
      </button>
    </div>
  );
}

function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <nav
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 20px",
    borderBottom: "1px solid #ddd",
  }}
>
  <h2>ElectroMart</h2>

  <div style={{ display: "flex", gap: "15px" }}>
    <Link to="/">Home</Link>
    <Link to="/categories">Categories</Link>
    <Link to="/login">Login</Link>
    <Link to="/checkout">Checkout</Link>

    <span>🛒 Cart ({cart.length})</span>
  </div>
</nav>
  );
}
function App() {
  const { cart } = useContext(CartContext);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price),
    0
  );

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route
          path="/product/:id"
          element={<ProductDetails />}
        />

        <Route
          path="/checkout"
          element={<Checkout />}
        />

        <Route
          path="/categories"
          element={<Categories />}
        >
          <Route path="laptops" element={<Laptops />} />
          <Route path="mobiles" element={<Mobiles />} />
          <Route path="audio" element={<Audio />} />
          <Route path="watches" element={<Watches />} />
          <Route path="accessories" element={<Accessories />} />
          <Route path="monitors" element={<Monitors />} />
          <Route path="cameras" element={<Cameras />} />
        </Route>
      </Routes>

      <hr />

      <h3 style={{ padding: "10px" }}>
        Cart Total: ₹{total}
      </h3>
    </BrowserRouter>
  );
}

export default App;