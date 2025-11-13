// styles.js

const styles = {
  // --- Загальні ---
 app: {
  fontFamily: 'Arial, sans-serif',
  color: '#333',
  backgroundColor: '#f4f4f4',
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between', // додає авто-притискання футера вниз
},

  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
  },
  
  // --- 1. Header ---
  header: {
    backgroundColor: '#ffffff',
    padding: '20px 0',
    borderBottom: '1px solid #eee',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#e67e22',
    textDecoration: 'none',
  },

  // --- 2. Navigation ---
  nav: {
    display: 'flex',
    gap: '20px',
  },
  navLink: {
    textDecoration: 'none',
    color: '#555',
    fontWeight: 'bold',
    fontSize: '16px',
  },
  
  // --- 3. HomePage (Промо-банер) ---
  promoBanner: {
    backgroundColor: '#3498db',
    color: 'white',
    padding: '60px 40px',
    borderRadius: '8px',
    textAlign: 'center',
    margin: '40px 0',
  },
  promoTitle: {
    fontSize: '48px',
    margin: '0 0 10px 0',
  },
  promoText: {
    fontSize: '20px',
    margin: '0 0 20px 0',
  },
  promoButton: {
    backgroundColor: '#e67e22',
    color: 'white',
    padding: '12px 25px',
    textDecoration: 'none',
    borderRadius: '5px',
    fontWeight: 'bold',
  },

  // --- 3. HomePage (Секція карток) ---
  featuredSection: {
    margin: '40px 0',
  },
  featuredTitle: {
    textAlign: 'center',
    fontSize: '32px',
    marginBottom: '30px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)', // Робить 3 колонки
    gap: '30px',
  },
  
  // --- 4. Картка (FeaturedZooCard) ---
  // (Вам також знадобляться стилі для FeaturedZooCard.js, 
  // якщо ви їх теж видалили)
  card: {
    backgroundColor: '#ffffff',
    border: '1px solid #ddd',
    borderRadius: '8px',
    overflow: 'hidden', // Щоб зображення не вилазило
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
  },
  cardImage: {
    width: '100%',
    height: '200px',
    objectFit: 'cover', // Масштабує зображення
  },
  cardContent: {
    padding: '20px',
  },
  cardTitle: {
    fontSize: '22px',
    fontWeight: 'bold',
    margin: '0 0 10px 0',
  },
  cardDesc: {
    fontSize: '16px',
    color: '#666',
  },

  // --- 5. Footer ---
  footer: {
    backgroundColor: '#333',
    color: 'white',
    textAlign: 'center',
    padding: '40px 20px',
    marginTop: 'auto', // Притискає футер до низу
  }
};

export default styles;