import React from 'react';

const Counter = (props) => {
  console.log("Props received in Counter:", props);

  return (
    <div>
      {props.children}
      <button onClick={props.handleClicks}>
        {props.text}
      </button>
    </div>
  );
};

export default Counter;
