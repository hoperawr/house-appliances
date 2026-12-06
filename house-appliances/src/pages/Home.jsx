import { WishlistCard } from "../components/WishlistCard";
import { useState, useEffect } from "react";
import Papa from "papaparse";

export default function Home() {
  const [itemsDict, setItemsDict] = useState({});
  const isAdmin = sessionStorage.getItem("role") === "admin";

  useEffect(() => {
    fetch("/data.csv")
      .then((res) => res.text())
      .then((csvText) => {
        const { data } = Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,
        });

        const dict = {};
        data.forEach((item) => {
          item.isAdmin = isAdmin;
          dict[item.item_id.trim()] = item;
        });

        setItemsDict(dict);
      });
  }, []);
  return (
    <div>
      <h1>Home Page</h1>
      {Object.values(itemsDict).map((item) => (
        <WishlistCard
          key={item.item_id}
          item={item}
          // onRemove={handleRemove}
          // onTogglePurchased={handleTogglePurchased}
        />
      ))}
    </div>
  );
}
