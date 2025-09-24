import React, { useEffect, useState } from "react";
import OutfitBuilder from "./components/OutfitBuilder";

function App() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then(setProducts);
  }, []);

  function loginWithSpotify() {
    window.location.href = "http://localhost:5000/auth/spotify";
  }

  return (
    <div>
      <h1>Fashion Forward Shopping Experience</h1>
      <button onClick={loginWithSpotify}>Login with Spotify</button>
      <ul>
        {products.map((p: any) => (
          <li key={p.id}>
            {p.name} - <a href={p.affiliate} target="_blank" rel="noopener">Buy</a>
          </li>
        ))}
      </ul>
      <OutfitBuilder />
    </div>
  );
}

export default App;