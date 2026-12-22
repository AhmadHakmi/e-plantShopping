import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { ShoppingCart, Plus, Check, Leaf } from "lucide-react";
import { addItem, totalItems } from "./CartSlice";
export function Header({ page }) {
  const count = useSelector(totalItems);
  return (
    <header>
      <nav>
        <a className="brand" href="#home" aria-label="Paradise Nursery home">
          <Leaf /> <span>Paradise Nursery</span>
        </a>
        <a
          href="#home"
          aria-current={
            !["#plants", "#cart"].includes(page) ? "page" : undefined
          }
        >
          Home
        </a>
        <a
          href="#plants"
          aria-current={page === "#plants" ? "page" : undefined}
        >
          Plants
        </a>
        <a
          href="#cart"
          className="basket"
          aria-current={page === "#cart" ? "page" : undefined}
        >
          <ShoppingCart size={20} /> Cart <b aria-live="polite">{count}</b>
        </a>
      </nav>
    </header>
  );
}
const categories = ["Leafy greens", "Flowering plants", "Succulents"];
const plantsArray = [
  ["Fiddle Leaf Fig", 34, "Broad, sculptural leaves"],
  ["Rubber Plant", 26, "Glossy forest-green foliage"],
  ["Heartleaf Philodendron", 19, "Soft heart-shaped leaves"],
  ["Peperomia", 16, "Round leaves on compact stems"],
  ["Calathea", 24, "Finely striped foliage"],
  ["Chinese Evergreen", 29, "A full, leafy silhouette"],
  ["Hibiscus", 25, "Coral blooms with golden centers"],
  ["Jasmine", 18, "Delicate ivory blossoms"],
  ["Pink Begonia", 22, "Clusters of blush petals"],
  ["African Violet", 14, "Small violet blooms"],
  ["Kalanchoe", 15, "Bright tangerine flowers"],
  ["Gerbera Daisy", 17, "White petals and sunny centers"],
  ["Haworthia", 12, "A neat rosette of pointed leaves"],
  ["Snake Plant", 21, "Upright sword-like leaves"],
  ["Echeveria", 13, "Rounded layers of fleshy leaves"],
  ["Aloe Vera", 16, "Long, tapered spears"],
  ["Star Aloe", 11, "Low, spreading foliage"],
  ["Agave", 23, "An architectural rosette"],
].map(([name, cost, description], id) => ({
  name,
  cost,
  description,
  category: categories[Math.floor(id / 6)],
  image: new URL(`./art/${id}.svg`, import.meta.url).href,
}));
export const money = (value) => "$" + value.toFixed(2);
export default function ProductList() {
  const [filter, setFilter] = useState("All plants");
  const items = useSelector((s) => s.cart.items);
  const dispatch = useDispatch();
  function handleAddToCart(plant) {
    dispatch(addItem(plant));
  }
  return (
    <main className="wrap">
      <h1>Our plants</h1>
      <div className="filters">
        {["All plants", ...categories].map((label) => (
          <button
            key={label}
            aria-pressed={filter === label}
            onClick={() => setFilter(label)}
          >
            {label}
          </button>
        ))}
      </div>
      {categories
        .filter((c) => filter === "All plants" || filter === c)
        .map((category) => (
          <section key={category}>
            <h2>{category}</h2>
            <div className="grid">
              {plantsArray
                .filter((p) => p.category === category)
                .map((plant) => {
                  const addedToCart = items.some((i) => i.name === plant.name);
                  return (
                    <article key={plant.name}>
                      <img src={plant.image} alt={plant.name} />
                      <div className="details">
                        <div className="row">
                          <h3>{plant.name}</h3>
                          <strong>{money(plant.cost)}</strong>
                        </div>
                        <p>{plant.description}</p>
                        <button
                          disabled={addedToCart}
                          onClick={() => handleAddToCart(plant)}
                        >
                          {addedToCart ? (
                            <>
                              <Check size={17} /> Added to Cart
                            </>
                          ) : (
                            <>
                              <Plus size={17} /> Add to Cart
                            </>
                          )}
                        </button>
                      </div>
                    </article>
                  );
                })}
            </div>
          </section>
        ))}
    </main>
  );
}
