import React, { useState } from "react";
import FeaturedZooCard from "./FeaturedZooCard";

import Select from "./UI/Select";

import './HomePage.css';

const mockItems = [
  { id: 1, name: "Львівський 'Лімпопо'", desc: "Приватний зоопарк.", image: "/img/limpopo.jpg", type: "private" },
  { id: 2, name: "Київський зоопарк", desc: "Один з найбільших.", image: "/img/kyiv.jpg", type: "city" },
  { id: 3, name: "Харківський зоопарк", desc: "Найстаріший в Україні.", image: "/img/kharkiv.jpg", type: "city" },
  { id: 4, name: "Одеський зоопарк", desc: "Морські леви, пінгвіни!", image: "/img/odessa-zoo-5.jpg", type: "city" }, // Це зовнішнє посилання, його можна лишити
];

function CatalogPage() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filteredItems = mockItems.filter((item) => {
    const matchType = filter === "all" || item.type === filter;
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  return (
    <div className="container">
      <h1>Каталог зоопарків</h1>

      <div className="filters">
        <Select
          options={[
            { value: "all", label: "Всі" },
            { value: "city", label: "Міські" },
            { value: "private", label: "Приватні" },
          ]}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        <input
          type="text"
          placeholder="Пошук..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid">
        {filteredItems.map((item) => (
          <FeaturedZooCard key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
}

export default CatalogPage;
