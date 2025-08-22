 function ColorSwitch(props)
 {
  return (
    <button onClick={e => {
      e.stopPropagation();
      props.onChangeColor();
    }}>
      Change color
    </button>
  );

 }
export default ColorSwitch;
