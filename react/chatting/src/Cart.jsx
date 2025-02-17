import React, { use, useEffect, useState } from 'react'

const Cart = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [quantities, setQuantities] = useState({});

  const [totalPrice, setTotalPrice] = useState(0);

  const [showPopup, setShowPopup] = useState(false);

  const [address, setAddress] = useState("");

  const placeOrder = async () => {
    if (!address.trim()) {
        alert("Please enter a valid address.");
        return;
    }

    try {
        const response = await fetch("http://127.0.0.1:8000/order/place-order/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("access")}`,
            },
            body: JSON.stringify({ address }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Failed to place order.");
        }

        alert("Order placed successfully!");
        setShowPopup(false);  // Close popup after placing order
        console.log("Order Data:", data);  // Log order details
        fetchCartData();  // Refresh cart

    } catch (error) {
        console.error("Error placing order:", error);
        alert(error.message);
    }
  };

    useEffect(() => {
        let total = 0;
        cart.forEach(item => {
            total += item.product.price * item.quantity;  // Price * Quantity
        });
        setTotalPrice(total);
    }, [cart]);  // Recalculate when cart changes


  const fetchCartData = () => {
    fetch("http://127.0.0.1:8000/cart/all/", {
        method: "GET",
        headers: {
            Authorization: `Bearer ${localStorage.getItem("access")}`,
            "Content-Type": "application/json",
        },
    })
    .then(response => response.json())
    .then(data => setCart(data))
    .catch(error => console.error("Error fetching cart:", error));
    };

    useEffect(() => {
        fetchCartData();
    }, []);

  const handleRemoveFromCart = (cartId) => {
      fetch(`http://127.0.0.1:8000/cart/remove/${cartId}/`, {
          method: "DELETE",
          headers: {
              Authorization: `Bearer ${localStorage.getItem("access")}`,
          },
      })
      .then(response => response.json())
      .then(() => {
          alert("Item removed from cart!");
          fetchCartData(); // Refresh cart
      })
      .catch(error => console.error("Error removing item:", error));
  };

  const handleUpdateCart = (cartId, action) => {
      fetch(`http://127.0.0.1:8000/cart/update/${cartId}/`, {
          method: "PUT",
          headers: {
              Authorization: `Bearer ${localStorage.getItem("access")}`,
              "Content-Type": "application/json",
          },
          body: JSON.stringify({ action }),
      })
      .then(response => response.json())
      .then(() => {
          fetchCartData(); // Refresh cart
      })
      .catch(error => console.error("Error updating cart:", error));
  };

  return (
    <div>
    <h2>Cart</h2>
    <div className="cart-container">
        {cart.length === 0 ? <p>Cart is empty</p> : cart.map(item => (
            <div className="cart-item" key={item.id}>
               
                <p>{item.product.name}</p> 
                <button onClick={() => handleUpdateCart(item.id, "decrease")}>-</button>
                <p> {item.quantity} pcs</p>
                <button onClick={() => handleUpdateCart(item.id, "increase")}>+</button>
                <button onClick={() => handleRemoveFromCart(item.id)}>Remove</button>
            </div>
        ))}
    </div>

    {/* Total Price & Place Order Section */}
    {cart.length > 0 && (
        <div className="cart-summary">
            <h3>Total Price: ₹{totalPrice.toFixed(2)}</h3>
            <button onClick={()=>setShowPopup(true)}>Place Order</button>
        </div>          
    )}

     {/* Address Popup */}
     {showPopup && (
           <div className="popup">
           <div className="popup-content">
               <h3>Enter Your Address</h3>
               <input
                   type="text"
                   placeholder="Enter delivery address"
                   value={address}
                   onChange={(e) => setAddress(e.target.value)}
               />
               <button onClick={placeOrder}>Confirm Order</button>
               <button onClick={() => setShowPopup(false)}>Cancel</button>
            </div>
        </div>
    )}          
    </div>
  )
}

export default Cart
