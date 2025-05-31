import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CategoryScreen = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([
    { name: 'Clothes', image: '/assets/cloths.png' },
    { name: 'Shoes', image: '/assets/shoes.jpg' },
    { name: 'Electronics', image: '/assets/electronics.jpg' },
    { name: 'Grocery', image: '/assets/grocery.jpg' },
  ]);

  useEffect(() => {
    const apiCategories = [
      { name: 'Furniture', image: '/assets/furniture.jpg' },
      { name: 'Toys', image: '/assets/toys.jpg' },
    ];

    setCategories((prev) => {
      const names = prev.map((cat) => cat.name);
      const newUnique = apiCategories.filter((cat) => !names.includes(cat.name));
      return [...prev, ...newUnique];
    });
  }, []);

  const handleCategoryClick = (name) => {
    if (name.toLowerCase() === 'clothes') {
      navigate('/clothlist');
    } else if (name.toLowerCase() === 'shoes') {
      navigate('/footware');
    } else {
      navigate(`/category/${name.toLowerCase()}`);
    }
  };

  const isMobile = window.innerWidth <= 768;

  return (
    <div
      style={{
        backgroundImage: "url('/assets/category.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        fontFamily: 'Inter, Roboto, sans-serif',
        padding: isMobile ? '10px' : '20px',
        position: 'relative',
      }}
    >
      <div
        onClick={() => navigate('/cart')}
        style={{
          position: 'absolute',
          top: isMobile ? '10px' : '20px',
          right: isMobile ? '10px' : '20px',
          cursor: 'pointer',
          fontSize: isMobile ? '20px' : '24px',
          background: '#fff',
          padding: '6px 10px',
          borderRadius: '8px',
          boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
          zIndex: 1,
        }}
      >
        🛒
      </div>

      <h2
        style={{
          textAlign: 'center',
          color: '#fff',
          textShadow: '1px 1px 4px #000',
          marginBottom: '20px',
          fontSize: isMobile ? '22px' : '32px',
        }}
      >
        Shop by Category
      </h2>

      <div
        style={{
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          gap: '20px',
          flexWrap: 'wrap',
          justifyContent: 'center',
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
            gap: '16px',
            flex: '1 1 60%',
            minWidth: '280px',
          }}
        >
          {categories.map((cat, index) => (
            <div
              key={index}
              onClick={() => handleCategoryClick(cat.name)}
              style={{
                cursor: 'pointer',
                borderRadius: '12px',
                padding: '10px',
                backdropFilter: 'blur(6px)',
                backgroundColor: 'rgba(255, 255, 255, 0.15)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                transition: 'transform 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.03)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            >
              <img
                src={cat.image}
                alt={cat.name}
                style={{
                  width: '100%',
                  height: isMobile ? '100px' : '120px',
                  objectFit: 'cover',
                  borderRadius: '8px',
                }}
              />
              <h4
                style={{
                  textAlign: 'center',
                  marginTop: '8px',
                  color: '#fff',
                  textShadow: '1px 1px 3px #000',
                  fontSize: isMobile ? '16px' : '18px',
                }}
              >
                {cat.name}
              </h4>
            </div>
          ))}
        </div>

        <div
          style={{
            flex: '1 1 35%',
            minWidth: '260px',
            textAlign: 'center',
          }}
        >
          <img
            src="/assets/category1.jpg"
            alt="Category Highlight"
            style={{
              width: isMobile ? '100%' : '550px',
              height: isMobile ? '300px' : '600px',
              objectFit: 'cover',
              borderRadius: '20px',
              boxShadow: '0 6px 18px rgba(0,0,0,0.3)',
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default CategoryScreen;
