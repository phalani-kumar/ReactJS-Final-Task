// import React, { useState, useEffect, useContext, useCallback } from "react";
// import { CartContext } from "../context/CartContext";

// export default function Home() {
//   const [products, setProducts] = useState([]);
//   const { dispatch, cart } = useContext(CartContext);

//   useEffect(() => {
//     fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=")
//       .then((res) => res.json())
//       .then((data) => setProducts(data.meals || []));
//   }, []);

//   const addToCart = useCallback((meal) => {
//     dispatch({
//       type: "ADD",
//       payload: {
//         id: meal.idMeal,
//         title: meal.strMeal,
//         image: meal.strMealThumb,
//         price: Math.floor(Math.random() * 300 + 100),
//       },
//     });
//   }, [dispatch]);

//   const totalAmount = cart.reduce(
//     (acc, item) => acc + item.price * item.qty,
//     0
//   );

//   return (
//     <div className="container">
//       <h1>Food Menu 🍽️</h1>
//       <h2>Cart Total: ₹{totalAmount}</h2>

//       <div className="grid">
//         {products.map((meal) => (
//           <div key={meal.idMeal} className="card">
//             <img src={meal.strMealThumb} className="product-img" />
//             <h3>{meal.strMeal}</h3>
//             <p>{meal.strCategory}</p>
//             <p>₹{Math.floor(Math.random() * 300 + 100)}</p>

//             <button onClick={() => addToCart(meal)}>
//               Add to Cart
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

import React, { useState, useEffect, useContext, useCallback } from "react";
import { CartContext } from "../context/CartContext";

export default function Home() {
  const [products, setProducts] = useState([]);
  const { dispatch, cart } = useContext(CartContext);

  // ✅ Fetch API + assign FIXED price once
  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=")
      .then((res) => res.json())
      .then((data) => {
        const mealsWithPrice = (data.meals || []).map((meal) => ({
          ...meal,
          price: Math.floor(Math.random() * 300 + 100), // ✅ only once
        }));

        setProducts(mealsWithPrice);
      });
  }, []);

  // ✅ Add to cart (uses stored price)
  const addToCart = useCallback(
    (meal) => {
      dispatch({
        type: "ADD",
        payload: {
          id: meal.idMeal,
          title: meal.strMeal,
          image: meal.strMealThumb,
          price: meal.price, // ✅ fixed price
        },
      });
    },
    [dispatch]
  );

  // ✅ Cart Total
  const totalAmount = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <div className="container">
      <h1>Food Menu 🍽️</h1>

      <h2>Cart Total: ₹{totalAmount}</h2>

      <div className="grid">
        {products.map((meal) => (
          <div key={meal.idMeal} className="card">
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="product-img"
            />

            <h3>{meal.strMeal}</h3>
            <p>{meal.strCategory}</p>

            {/* ✅ FIXED PRICE */}
            <p>₹{meal.price}</p>

            <button onClick={() => addToCart(meal)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}