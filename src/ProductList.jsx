import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';

function ProductList({ onHomeClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});

  const plantsArray = [
    {
      category: 'Air Purifying Plants',
      plants: [
        {
          name: 'Snake Plant',
          image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?auto=format&fit=crop&w=600&q=80',
          description: 'Produces oxygen at night and adapts easily to low light.',
          cost: '$15',
        },
        {
          name: 'Spider Plant',
          image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=600&q=80',
          description: 'Filters indoor air and grows graceful arching leaves.',
          cost: '$12',
        },
      ],
    },
    {
      category: 'Aromatic Fragrant Plants',
      plants: [
        {
          name: 'Lavender',
          image: 'https://images.unsplash.com/photo-1565011523534-747a8601f10a?auto=format&fit=crop&w=600&q=80',
          description: 'Calming fragrance and soft purple blooms in bright light.',
          cost: '$18',
        },
        {
          name: 'Jasmine',
          image: 'https://images.unsplash.com/photo-1592729645009-b21d1e014143?auto=format&fit=crop&w=600&q=80',
          description: 'Sweet-scented blossoms that brighten sunny spaces.',
          cost: '$20',
        },
      ],
    },
  ];

  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prev) => ({
      ...prev,
      [plant.name]: true,
    }));
  };

  const handleContinueShopping = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  return (
    <div>
      <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 24px', backgroundColor: '#2e7d32', color: '#fff' }}>
        <a href="#home" onClick={onHomeClick} style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>
          Paradise Nursery
        </a>
        <div>
          <button
            onClick={() => setShowCart(false)}
            style={{ marginRight: '12px', padding: '6px 12px', cursor: 'pointer' }}
          >
            Plants
          </button>
          <button
            onClick={() => setShowCart(true)}
            style={{ padding: '6px 12px', cursor: 'pointer' }}
          >
            Cart ({totalQuantity})
          </button>
        </div>
      </nav>

      {!showCart ? (
        <div style={{ padding: '24px' }}>
          {plantsArray.map((categoryObj) => (
            <div key={categoryObj.category} style={{ marginBottom: '32px' }}>
              <h2 style={{ marginBottom: '16px' }}>{categoryObj.category}</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
                {categoryObj.plants.map((plant) => {
                  const isAdded = Boolean(addedToCart[plant.name]);
                  return (
                    <div key={plant.name} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '16px' }}>
                      <img
                        src={plant.image}
                        alt={plant.name}
                        style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '6px', marginBottom: '10px' }}
                      />
                      <h3>{plant.name}</h3>
                      <p style={{ margin: '8px 0', color: '#555' }}>{plant.description}</p>
                      <p style={{ fontWeight: 'bold', marginBottom: '12px' }}>{plant.cost}</p>
                      <button
                        disabled={isAdded}
                        onClick={() => handleAddToCart(plant)}
                        style={{
                          padding: '8px 16px',
                          backgroundColor: isAdded ? '#9e9e9e' : '#2e7d32',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: isAdded ? 'default' : 'pointer',
                        }}
                      >
                        {isAdded ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
