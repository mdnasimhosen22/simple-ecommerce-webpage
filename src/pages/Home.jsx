import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import productsData from "../data/productsData ";
const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("");
 const navigate = useNavigate();

  // প্রোডাক্ট ফিল্টার ও সাজানো
  const filteredProducts = productsData
    .filter(
      (product) =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortOrder === "lowToHigh") return a.price - b.price;
      if (sortOrder === "highToLow") return b.price - a.price;
      return 0;
    });

  const handleAddToCart = (product) => {
    console.log("কার্টে যোগ হয়েছে:", product);
    // এখানে context API দিয়ে যোগ করতে পারবে
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">🏠 হোম পেজ</h1>

      {/* সার্চ এবং ফিল্টার */}
      <div className="flex flex-col md:flex-row gap-4 mb-4">
        <input
          type="text"
          placeholder="প্রোডাক্ট সার্চ করুন..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border p-2 rounded w-full md:w-1/2"
        />

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border p-2 rounded w-full md:w-1/4"
        >
          <option value="">দাম অনুযায়ী সাজান</option>
          <option value="lowToHigh">কম থেকে বেশি</option>
          <option value="highToLow">বেশি থেকে কম</option>
        </select>
      </div>

      {/* প্রোডাক্ট লিস্ট */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filteredProducts.map((product) => (
          <div key={product.id} className="border rounded p-4 shadow">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-40 object-cover mb-2 rounded"
            />
            <h2
              onClick={() => navigate(`/product/${product.id}`)}
              className="text-lg font-semibold mb-1 cursor-pointer hover:text-blue-600"
            >
              {product.title}
            </h2>
            <p className="text-sm mb-1">{product.description}</p>
            <p className="font-bold mb-2">৳ {product.price}</p>
            <button
              onClick={() => handleAddToCart(product)}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              🛒 Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
// return (
//     <div className="p-4">
//       <h1 className="text-2xl font-bold mb-4">🏠 হোম পেজ</h1>
//       <ProductContainer />
//     </div>
//   );
};

export default Home;

