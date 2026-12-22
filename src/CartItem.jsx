import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Minus, Plus, Trash2, ArrowLeft } from "lucide-react";
import { removeItem, updateQuantity, totalItems } from "./CartSlice";
import { money } from "./ProductList";
export default function CartItem() {
  const items = useSelector((state) => state.cart.items);
  const count = useSelector(totalItems);
  const dispatch = useDispatch();
  const [notice, setNotice] = useState(false);
  const total = items.reduce((sum, item) => sum + item.cost * item.quantity, 0);
  function change(name, quantity) {
    dispatch(
      quantity > 0 ? updateQuantity({ name, quantity }) : removeItem(name),
    );
    setNotice(false);
  }
  return (
    <main className="wrap">
      <h1>Shopping cart</h1>
      <div className="cart">
        <section>
          {!count && <h2>Your cart is empty.</h2>}
          {items.map(({ name, cost, image, quantity }) => (
            <article className="line" key={name}>
              <img src={image} alt={name} />
              <div>
                <h3>{name}</h3>
                <p>{money(cost)} each</p>
                <div className="stepper">
                  <button
                    aria-label={"Decrease " + name}
                    onClick={() => change(name, quantity - 1)}
                  >
                    <Minus size={16} />
                  </button>
                  {quantity}
                  <button
                    aria-label={"Increase " + name}
                    onClick={() => change(name, quantity + 1)}
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
              <div className="amount">
                <strong>{money(cost * quantity)}</strong>
                <button className="delete" onClick={() => change(name, 0)}>
                  <Trash2 size={15} />
                  Delete
                </button>
              </div>
            </article>
          ))}
          <a className="back" href="#plants">
            <ArrowLeft size={18} />
            Continue Shopping
          </a>
        </section>
        <aside>
          <h2>Order summary</h2>
          <div className="row">
            Total plants <b>{count}</b>
          </div>
          <hr />
          <div className="row" aria-live="polite">
            Total cost <strong>{money(total)}</strong>
          </div>
          <button disabled={!count} onClick={() => setNotice(true)}>
            Checkout
          </button>
          {notice && (
            <p role="status">Coming Soon! Checkout is still growing.</p>
          )}
        </aside>
      </div>
    </main>
  );
}
