import React from 'react';

const Child = ({ onToggle }) => {
  console.log("👶 Child rendered");
  return (
    <div>
      <button onClick={onToggle}>Toggle Theme</button>
    </div>
  );
};

export default React.memo(Child); // ✅ prevents re-render if props are same
