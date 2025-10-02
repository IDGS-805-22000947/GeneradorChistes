import React from 'react';

function Display({ joke, isLoading, onGetJoke, categorySelected }) {
  return (
    <div className="joke-display mt-4">
      <h3>2. ¡Obtén tu chiste!</h3>
      <div className="joke-card">
        {isLoading ? (
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        ) : (
          joke || 'Aquí aparecerá tu chiste...'
        )}
      </div>
      <button 
        className="btn btn-primary btn-lg mt-3" 
        onClick={onGetJoke}
        disabled={isLoading || !categorySelected}
      >
        {isLoading ? 'Pensando...' : 'Generar Chiste'}
      </button>
    </div>
  );
}

export default Display;