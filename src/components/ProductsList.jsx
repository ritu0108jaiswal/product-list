import React, { useState, useEffect } from "react";
import styles from "./ProductList.module.scss";

function ProductsList() {
  const [productsList, setProductsList] = useState([]);
  const [sorting, setSorting] = useState("asc");
  const [isDark, setIsDark] = useState(false);
  const [gridLayout, setGridLayout] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const apiUrl = `https://fakestoreapi.com/products?sort=${sorting}`;
    console.log("apiUrl:", apiUrl);
    fetch(apiUrl)
      .then((res) => res.json())
      .then((data) => {
        setProductsList(data);
        console.log("data", data);
      })
      .catch((error) => {
        console.log("Error in loading api");
      });
  }, [sorting]);
  const handleSorting = (e) => {
    setSorting(e.target.value);
  };
  const handleBgColor = () => {
    setIsDark((prev) => !prev);
  };

  const handleListLayout = () => {
    setGridLayout((prev) => !prev);
  };

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };
  const filteredSearch = productsList.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );
  console.log("Search", filteredSearch);
  return (
    <div
      className={`${styles.productList} ${
        gridLayout ? styles.grid : styles.list
      }`}
    >
      <h2>Product List</h2>
      <div className={styles.filter}>
        <label>Select Order:</label>
        <select onChange={handleSorting} value={sorting}>
          <option value="asc">Asc</option>
          <option value="desc">Desc</option>
        </select>
        <label>Theme:</label>
        <button onClick={handleBgColor}>Dark Mode</button>
        <label>Layout:</label>
        <button on onClick={handleListLayout}>
          {gridLayout ? "grid" : "List "}
        </button>
      </div>
      <div className={styles.searchbox}>
        Search:
        <input type="text" value={searchQuery} onChange={handleSearch} />
      </div>
      <ul className={styles.productCard}>
        {filteredSearch.map((item) => (
          <li
            key={item.id}
            className={styles.cardBody}
            style={{
              background: isDark ? "#000" : "#fff",
              color: isDark ? "#fff" : "#000",
            }}
          >
            <span className={styles.image}>
              <img src={item.image} />
            </span>
            <span className={styles.title}>
              {item.title}
              <br /> Price: {item.price}{" "}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductsList;
