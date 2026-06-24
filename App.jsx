
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => setProducts(res.data));
  }, []);

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, qty: item.qty + 1 }
          : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, qty: item.qty - 1 }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const filteredProducts = products.filter((product) =>
    product.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Navbar */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          <h1 className="text-3xl font-bold text-indigo-600">
            ShopEase
          </h1>

          <div className="flex items-center gap-4">
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="border px-4 py-2 rounded-full outline-none"
            />

            <div className="bg-indigo-600 text-white px-4 py-2 rounded-full">
              Cart ({cart.length})
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">

          <h1 className="text-5xl font-bold mb-4">
            Discover Amazing Products
          </h1>

          <p className="text-lg opacity-90">
            Shop premium quality products at
            unbeatable prices.
          </p>

          <button className="mt-8 bg-white text-indigo-700 px-8 py-3 rounded-full font-bold hover:scale-105 transition">
            Shop Now
          </button>
        </div>
      </section>

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto grid lg:grid-cols-4 gap-8 p-6">

        {/* Product Section */}
        <div className="lg:col-span-3">

          <h2 className="text-3xl font-bold mb-6">
            Featured Products
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition duration-300"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-56 w-full object-contain p-5"
                />

                <div className="p-4">

                  <h3 className="font-bold line-clamp-2 h-12">
                    {product.title}
                  </h3>

                  <div className="flex items-center justify-between mt-3">

                    <p className="text-2xl font-bold text-indigo-600">
                      ₹{Math.round(product.price * 85)}
                    </p>

                    <span className="text-yellow-500">
                      ⭐ {product.rating?.rate}
                    </span>

                  </div>

                  <button
                    onClick={() =>
                      addToCart(product)
                    }
                    className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl"
                  >
                    Add To Cart
                  </button>

                </div>
              </div>
            ))}

          </div>
        </div>

        {/* Cart Section */}
        <div className="bg-white rounded-2xl shadow-lg p-5 h-fit sticky top-24">

          <h2 className="text-2xl font-bold mb-5">
            Shopping Cart
          </h2>

          {cart.length === 0 ? (
            <p className="text-gray-500">
              Cart is empty
            </p>
          ) : (
            <>
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="border-b py-4"
                >
                  <h4 className="font-semibold text-sm">
                    {item.title}
                  </h4>

                  <p className="text-indigo-600 font-bold mt-1">
                    ₹
                    {Math.round(
                      item.price * 85
                    )}
                  </p>

                  <div className="flex items-center gap-3 mt-2">

                    <button
                      onClick={() =>
                        decreaseQty(item.id)
                      }
                      className="bg-red-500 text-white w-8 h-8 rounded-full"
                    >
                      -
                    </button>

                    <span>{item.qty}</span>

                    <button
                      onClick={() =>
                        increaseQty(item.id)
                      }
                      className="bg-green-500 text-white w-8 h-8 rounded-full"
                    >
                      +
                    </button>

                  </div>
                </div>
              ))}

              <div className="mt-5">

                <h3 className="text-2xl font-bold">
                  ₹{Math.round(total * 85)}
                </h3>

                <button className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl">
                  Proceed to Checkout
                </button>

              </div>
            </>
          )}
        </div>

      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-white mt-10">
        <div className="max-w-7xl mx-auto px-6 py-10 text-center">

          <h2 className="text-3xl font-bold">
            ShopEase
          </h2>

          <p className="text-gray-400 mt-2">
            Your Premium Shopping Destination
          </p>

        </div>
      </footer>

    </div>
  );
}

export default App;
