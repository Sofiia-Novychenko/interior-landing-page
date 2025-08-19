import React from "react";
// спробуй ще подумати про fill="currentColor"

function Icon({ name, className = "", ...props }) {
  return (
    <svg className={`icon ${className}`} {...props}>
      <use xlinkHref={`/icons/icons.svg#icon-${name}`}></use>
    </svg>
  );
}

export default Icon;
