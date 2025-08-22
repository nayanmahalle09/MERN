import React from 'react';

const Child = (props) => {
  console.log("Child rendered...");
  return <div>I am Child, my name is {props.name}</div>;
};

export default React.memo(Child);
