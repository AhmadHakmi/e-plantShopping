import React, { useState, useEffect } from "react";
import { ArrowRight, Sprout } from "lucide-react";
import AboutUs from "./AboutUs";
import ProductList, { Header } from "./ProductList";
import CartItem from "./CartItem";
import "./App.css";
export default function App() {
  const [page, setPage] = useState(location.hash);
  useEffect(() => {
    function navigate() {
      setPage(location.hash);
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  return (
    <>
      <Header page={page} />
      {page === "#plants" ? (
        <ProductList />
      ) : page === "#cart" ? (
        <CartItem />
      ) : (
        <main className="hero">
          <section>
            <div className="eyebrow">
              <Sprout size={20} /> Indoor plant shop
            </div>
            <h1>
              Paradise
              <br />
              <em>Nursery</em>
            </h1>
            <AboutUs />
            <button onClick={() => (location.hash = "plants")}>
              Get Started <ArrowRight size={20} />
            </button>
          </section>
          <div
            className="greenhouse"
            role="img"
            aria-label="Houseplants on a sunny greenhouse shelf"
          />
        </main>
      )}
    </>
  );
}
