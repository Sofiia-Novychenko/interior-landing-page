import React from "react";

function Icon({ name, className = "", ...props }) {
  return (
    <svg className={`icon ${className}`} {...props}>
      <use xlinkHref={`/icons/icons.svg#icon-${name}`}></use>
    </svg>
  );
}

export default Icon;
