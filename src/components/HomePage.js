// HomePage.js
import React from 'react';
import './HomePage.css'; // <-- Імпортуємо CSS
import FeaturedZooCard from './FeaturedZooCard';

function HomePage() {
  return (
    // Використовуємо className
    <div className="container">
      {/* Промо-секція */}
      <div className="promo-banner">
        <h1>Відвідай Світ Дикої Природи</h1>
        <p>Найкращі пропозиції та квитки у провідні зоопарки України</p>
        <a href="#" className="promo-button">Дивитись пропозиції</a>
      </div>

      {/* Картки */}
      <div className="featured-section">
        <h2 className="featured-title">Наші Топ Пропозиції</h2>
        <div className="grid">
          {/* Додаємо 'id' для карток */}
          <FeaturedZooCard
            id={1}
            name="Львівський 'Лімпопо'"
            desc="Приватний зоопарк із великою колекцією тварин."
            image="/img/limpopo.jpg" // Переконайтесь, що ці фото є в папці public/img
          />
          <FeaturedZooCard
            id={2}
            name="Київський зоопарк"
            desc="Один з найбільших і найстаріших зоопарків України."
            image="/img/kyiv.jpg"
          />
          <FeaturedZooCard
            id={3}
            name="Харківський зоопарк"
            desc="Нещодавно реконструйований сучасний зоопарк."
            image="/img/kharkiv.jpg"
          />
        </div>
      </div>
    </div>
  );
}

export default HomePage;