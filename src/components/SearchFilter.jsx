import React, { useState } from "react";
import useDebounce from "./hooks/useDebounce";
function SearchFilter() {
  const stocks = ["TCS", "INFY", "HDFC", "ICICI", "SBIN"];
  const [searchValue, setSearchValue] = useState("");
  const debounceSearch = useDebounce(searchValue, 2000);
  const filteredSearch = stocks.filter((item) =>
    item.toLowerCase().includes(debounceSearch.toLowerCase())
  );
  const handleSearchBox = (e) => {
    setSearchValue(e.target.value);
  };

  return (
    <div class="content">
      <label>Search Stocks:</label>
      <input type="text" onChange={handleSearchBox} />
      <ul>
        {filteredSearch.map((name, index) => (
          <li style={{ listStyle: "none", textAlign: "left" }} key={index}>
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SearchFilter;
