import React from "react";

const Button = (props) => {
  return (
    <button className={` ${props.className}`}>
      {props.icon}
      {props.text}
    </button>
  );
};

export default Button;
