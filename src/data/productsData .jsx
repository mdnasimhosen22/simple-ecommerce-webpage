// src/data/products.js

const productsData = [
  {
    id: 1,
    title: "প্রোডাক্ট ১",
    description: "এটি প্রোডাক্ট ১ এর সংক্ষিপ্ত বিবরণ।",
    price: 120,
    image: "https://plus.unsplash.com/premium_photo-1680985551009-05107cd2752c?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGhvbmV8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 2,
    title: "প্রোডাক্ট ২",
    description: "এটি প্রোডাক্ট ২ এর সংক্ষিপ্ত বিবরণ।",
    price: 80,
    image: "https://plus.unsplash.com/premium_photo-1680985551009-05107cd2752c?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGhvbmV8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 3,
    title: "প্রোডাক্ট ৩",
    description: "এটি প্রোডাক্ট ৩ এর সংক্ষিপ্ত বিবরণ।",
    price: 200,
    image: "https://plus.unsplash.com/premium_photo-1680985551009-05107cd2752c?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGhvbmV8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 5,
    title: "প্রোডাক্ট ২",
    description: "এটি প্রোডাক্ট ২ এর সংক্ষিপ্ত বিবরণ।",
    price: 80,
    image: "https://plus.unsplash.com/premium_photo-1680985551009-05107cd2752c?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGhvbmV8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 6,
    title: "প্রোডাক্ট ৩",
    description: "এটি প্রোডাক্ট ৩ এর সংক্ষিপ্ত বিবরণ।",
    price: 200,
    image: "https://plus.unsplash.com/premium_photo-1680985551009-05107cd2752c?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGhvbmV8ZW58MHx8MHx8fDA%3D"
  }
  
];

export default productsData;

// src/components/ProductContainer.jsx
// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";

// const ProductContainer = () => {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [sortOrder, setSortOrder] = useState("");
//   const navigate = useNavigate();
 
//   // https://dummyjson.com/products
//   // 🔵 API থেকে ডেটা আনা
//   useEffect(() => {
//     fetch(" https://fakestoreapi.com/products")
//       .then((res) => res.json())
//       .then((data) => {
//         console.log(data);
//         setProducts(data);
//         setLoading(false);
//       })
//       .catch((error) => {
//         console.error("ডেটা লোডে সমস্যা:", error);
//         setLoading(false);
//       });
//   }, []);

//   const filteredProducts = products

//     .filter(
//       (product) =>
//         product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         product.description.toLowerCase().includes(searchTerm.toLowerCase())
        
//     )
     
//     .sort((a, b) => {
//       if (sortOrder === "lowToHigh") return a.price - b.price;
//       if (sortOrder === "highToLow") return b.price - a.price;
//       return 0;
//     });
//     console.log(filteredProducts.product);

//   const handleAddToCart = (product) => {
//     console.log("কার্টে যোগ:", product);
//   };

//   if (loading) {
//     return <p className="p-4">🔄 লোড হচ্ছে...</p>;
//   }

//   return (
//     <div>
//       {/* সার্চ ও ফিল্টার */}
//       <div className="flex flex-col md:flex-row gap-4 mb-4">
//         <input
//           type="text"
//           placeholder="প্রোডাক্ট সার্চ করুন..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="border p-2 rounded w-full md:w-1/2"
//         />
//         <select
//           value={sortOrder}
//           onChange={(e) => setSortOrder(e.target.value)}
//           className="border p-2 rounded w-full md:w-1/4"
//         >
//           <option value="">দাম অনুযায়ী সাজান</option>
//           <option value="lowToHigh">কম থেকে বেশি</option>
//           <option value="highToLow">বেশি থেকে কম</option>
//         </select>
//       </div>

//       {/* প্রোডাক্ট লিস্ট */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         {filteredProducts.map((product) => (
//           <div key={products.id} className="border rounded p-4 shadow">
//             <img
//               src={product.image}
//               alt={product.title}
//               className="w-full h-40 object-contain mb-2 rounded bg-white"
//             />
//             <h2
//               onClick={() => navigate(`/product/${product.id}`)}
//               className="text-lg font-semibold mb-1 cursor-pointer hover:text-blue-600"
//             >
//               {product.title}
//             </h2>
//             <p className="text-sm mb-1">{product.description}</p>
//             <p className="font-bold mb-2">$ {product.price}</p>
//             <button
//               onClick={() => handleAddToCart(products)}
//               className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//             >
//               🛒 Add to Cart
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ProductContainer;
