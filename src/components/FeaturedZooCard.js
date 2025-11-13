// FeaturedZooCard.js
import React from 'react';
import './FeaturedZooCard.css'; // <-- 1. Імпортуємо CSS
import { Link } from 'react-router-dom'; // <-- 2. Використовуємо Link для навігації

// 3. Приймаємо 'id' для посилання
function FeaturedZooCard({ id, name, desc, image }) {
  return (
    // 4. Використовуємо className замість style
    <div className="card"> 
      <img src={image} alt={name} className="card-img" />
      <div className="card-content">
        <h3>{name}</h3>
        <p>{desc}</p>
        {/* 5. Робимо кнопку посиланням на сторінку товару */}
        <Link to={`/item/${id}`} className="card-button">
          Дізнатись більше
        </Link>
      </div>
    </div>
  );
}

export default FeaturedZooCard;