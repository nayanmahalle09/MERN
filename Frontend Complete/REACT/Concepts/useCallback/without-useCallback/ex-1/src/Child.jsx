import React from 'react';

const Child = (props) => {
  console.log(" Child rendered");
  return (
    <div>
      <button onClick={props.prop}>Click Child</button>
    </div>
  );
};

export default React.memo(Child);
