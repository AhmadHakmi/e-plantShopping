# Paradise Nursery — e-plantShopping

A React storefront for an indoor plant nursery. Browse 18 plants in three collections and manage a cart with Redux Toolkit. Prices are in USD. Checkout displays a Coming Soon notice and does not process orders.

## Run locally

Use Node.js 22.12+ or a newer supported release and npm. From the folder containing package.json run

```sh
npm ci
npm run dev
```

Open the local URL shown by Vite. Run `npm run build` to create the static site in `dist`. Run `npm run preview` to inspect that build.

## How it works

- `src/App.jsx` switches between Home, Plants and Cart using URL hashes. The landing page includes `src/AboutUs.jsx` and the greenhouse background in `src/App.css`.
- `src/ProductList.jsx` defines three collections of six plants, the category filters and the shared navigation. The disabled button is derived from cart membership so it resets on removal.
- `src/CartSlice.jsx` defines addItem, removeItem, updateQuantity and the totalItems selector. `src/store.js` registers the reducer and `src/main.jsx` supplies the store to React.
- `src/CartItem.jsx` calculates subtotals and the order total. Decreasing from one removes the item. Navigation keeps the cart intact. Reloading the page clears it.

## Verify the cart

Add a Fiddle Leaf Fig and a Rubber Plant. The badge should read 2 and the total should be $60. Increase the fig to two. Its subtotal should be $68 and the order total $94. Decrease it, delete it, then decrease the rubber plant to zero. Confirm both products can be added again. Test Checkout with a nonempty cart.

## Project context

Built with AI assistance for the IBM Developing Front-End Apps with React project, following the [e-plantShopping lab](https://github.com/ibm-developer-skills-network/e-plantShopping). The application code and SVG illustrations are new. DM Sans and Fraunces are bundled through Fontsource. See the included font licenses and third-party notices.
