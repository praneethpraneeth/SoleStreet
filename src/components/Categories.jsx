
import React from 'react';
import './Categories.css';

const categories = [
  {
    id: 'men',
    name: "Men's Footwear",
    image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=700',
  },
  {
    id: 'women',
    name: "Women's Footwear",
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=700',
  },
  {
    id: 'sports',
    name: 'Sports Shoes',
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=700',
  },
  {
    id: 'casual',
    name: 'Casual Sneakers',
    image: 'https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=700',
  },
];

function Categories({ onSelectCategory }) {

  const handleCategoryClick = (event, categoryId) => {
    event.preventDefault();

    onSelectCategory(categoryId);

    document.getElementById('collections')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <section className="categories-section">
      <h2>SHOP BY CATEGORY</h2>

      <p>Find the perfect footwear for every occasion.</p>

      <div className="categories-grid">
        {categories.map((category) => (
          <a
            href="#collections"
            className="category-card"
            key={category.id}
            onClick={(event) =>
              handleCategoryClick(event, category.id)
            }
          >
            <img src={category.image} alt={category.name} />

            <h3>{category.name}</h3>

            <span>Explore Collection →</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Categories;
