import { Link, Outlet } from "react-router-dom";

export function Laptops() {
  return (
    <div>
      <h3>Laptops</h3>
      <ul>
        <li>Dell Laptop - ₹55,000</li>
        <li>HP Laptop - ₹48,000</li>
        <li>MacBook Air M3 - ₹1,15,000</li>
      </ul>
    </div>
  );
}

export function Mobiles() {
  return (
    <div>
      <h3>Mobiles</h3>
      <ul>
        <li>iPhone 15 - ₹75,000</li>
        <li>Samsung Galaxy S24 - ₹70,000</li>
        <li>OnePlus 12 - ₹65,000</li>
      </ul>
    </div>
  );
}

export function Audio() {
  return (
    <div>
      <h3>Audio Devices</h3>
      <ul>
        <li>Boat Headphones - ₹1,999</li>
        <li>Sony WH-1000XM5 - ₹29,999</li>
        <li>JBL Bluetooth Speaker - ₹4,999</li>
      </ul>
    </div>
  );
}

export function Watches() {
  return (
    <div>
      <h3>Smart Watches</h3>
      <ul>
        <li>Samsung Smart Watch - ₹8,999</li>
        <li>Apple Watch Series 9 - ₹42,999</li>
      </ul>
    </div>
  );
}

export function Accessories() {
  return (
    <div>
      <h3>Accessories</h3>
      <ul>
        <li>HP Keyboard - ₹1,200</li>
        <li>Logitech Wireless Mouse - ₹1,500</li>
      </ul>
    </div>
  );
}

export function Monitors() {
  return (
    <div>
      <h3>Monitors</h3>
      <ul>
        <li>Gaming Monitor - ₹18,000</li>
      </ul>
    </div>
  );
}

export function Cameras() {
  return (
    <div>
      <h3>Cameras</h3>
      <ul>
        <li>Canon DSLR Camera - ₹65,000</li>
      </ul>
    </div>
  );
}

function Categories() {
  return (
    <div>
      <h2>Electronics Categories</h2>

      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        <Link to="laptops">Laptops</Link>

        <Link to="mobiles">Mobiles</Link>

        <Link to="audio">Audio</Link>

        <Link to="watches">Watches</Link>

        <Link to="accessories">Accessories</Link>

        <Link to="monitors">Monitors</Link>

        <Link to="cameras">Cameras</Link>
      </div>

      <hr />

      <Outlet />
    </div>
  );
}

export default Categories;