<div className="product-card">
  <img
    src={product.image}
    alt={product.name}
    className="product-image"
  />

  <h3>{product.name}</h3>

  <p className="category">{product.category}</p>

  <h4>₹{product.price}</h4>

  <button onClick={() => addToCart(product)}>
    Add to Cart
  </button>
</div>