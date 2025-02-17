import React, { useEffect, useState } from 'react'
import fetchCartData from './Cart'

const Home = () => {
  const [loading, setLoading] = useState(false);

  const [products, setProduct] = useState([]);
  const [quantity, setQuantity] = useState({});


  
  const handleQuantityChange = (productId, value) => {
    setQuantity(prevQuantity => ({
        ...prevQuantity,
        [productId]: value
      }));
  };

  const handleAddToCart = (product, quantity) => {
    fetch("http://127.0.0.1:8000/cart/add-product/", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${localStorage.getItem("access")}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ product_id: product.id, quantity: quantity }),
    })
    .then(response => response.json())
    .then(data => {
        alert(data.message || "Item added to cart!");
        fetchCartData(); // Refresh cart
    })
    .catch(error => console.error("Error adding to cart:", error));
};

    const getProductData = async () => {

    setLoading(true); // Set loading state to true
    try {
      const response = await fetch("http://127.0.0.1:8000/products/all/", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setProduct(data); // Update the product state with fetched data

    } catch (error) {
      console.error("Error fetching product data:", error);
      alert("Failed to fetch product data");
    } finally {
      setLoading(false); // Ensure loading state is false in both success and failure cases
      }
    }

    useEffect(() => {
      getProductData();
    },[]);

  return (
    <div className="product-list">
            <h1>Product List</h1>
            <div className="product-container">
                {products.map((product) => (
                    <div className="product-card" key={product.id}>
                        <div className="product-image">
                            {product.image_url ? (
                                <img src={product.image_url} alt={product.name} />
                            ) : (
                                <p className="no-image">No image available</p>
                            )}
                        </div>
                        <div className="product-details">
                            <h3>{product.name}</h3>
                            <p className="price">₹{product.price}</p>
                            <input
                                type="number"
                                min="1"
                                value={quantity[product.id] || 1} // Default to 1
                                onChange={(e) => handleQuantityChange(product.id, parseInt(e.target.value))}
                            />
                            <button onClick={() => handleAddToCart(product, quantity[product.id] || 1)}>
                                Add to Cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
  )
}

export default Home
