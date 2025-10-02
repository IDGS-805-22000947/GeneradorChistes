import React from 'react';

function SeleccionCategoria({ onCategorySelect }) {
  const categories = [
    { id: 'colmos', name: 'Colmos' },
    { id: 'papa', name: 'De Papás' },
    { id: 'cortos', name: 'Cortos' }
  ];

  return (
    <div className="category-selector">
      <h3>1. Elige una categoría de chiste</h3>
      <div className="category-buttons">
        {categories.map(category => (
          <button 
            key={category.id} 
            className="btn btn-outline-primary"
            onClick={() => onCategorySelect(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SeleccionCategoria;