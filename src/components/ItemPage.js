import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Button from "./UI/Button";

import './ItemPage.css';

const mockItems = [
  { id: 1, name: "Львівський 'Лімпопо'", desc: "Приватний зоопарк з великою колекцією тварин.", image: "/img/limpopo.jpg", type: "private" },
  { id: 2, name: "Київський зоопарк", desc: "Один з найбільших зоопарків в Україні.", image: "/img/kyiv.jpg", type: "city" },
  { id: 3, name: "Харківський зоопарк", desc: "Найстаріший в Україні.", image: "/img/kharkiv.jpg", type: "city" },
   { id: 4, name: "Одеський зоопарк", desc: "Морські леви, пінгвіни!", image: "/img/odessa-zoo-5.jpg", type: "city" },
];

function ItemPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const item = mockItems.find((i) => i.id === Number(id));

  if (!item) {
    return <h2>Елемент не знайдено</h2>;
  }

  return (
    <div className="container">
      <Button onClick={() => navigate(-1)}>⬅ Назад</Button>
      <div className="item-page">
        <img src={item.image} alt={item.name} className="item-image" />
        <div className="item-info">
          <h1>{item.name}</h1>
          <p>{item.desc}</p>
          <p>Тип: {item.type === "city" ? "Міський" : "Приватний"}</p>
          <Button>Купити квиток</Button>
        </div>
      </div>
    </div>
  );
}

export default ItemPage;
