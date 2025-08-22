import React from 'react';

const Child = (props) => {

  return (
    <div>
      <button onClick={props.prop}>Click Child</button>
    </div>
  );
};

export default React.memo(Child);
