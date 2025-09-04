import React from 'react';

// Recibe: items (array), renderItem (función que recibe el item y retorna JSX)
const Lista = ({ items, renderItem }) => {
  return (
    <ul>
      {items.map((item, idx) => (
        <li key={idx}>
          {renderItem(item)}
        </li>
      ))}
    </ul>
  );
};

export default Lista;
