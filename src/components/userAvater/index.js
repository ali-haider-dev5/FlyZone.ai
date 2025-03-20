import React from "react";

const colors = ["#FF5733", "#33FF57", "#3357FF", "#FF33A1", "#A133FF"];

const getColorFromName = (name) => {
  if (!name) return "#999"; 
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length]; 
};

export const UserAvatar = ({ name, size , topMargin  }) => { // Default size = 50px
  const firstLetter = name ? name.charAt(0).toUpperCase() : "?";
  const bgColor = getColorFromName(name);

  return (
    <div
      style={{
        width: `${size}px`,  // Adjusted width dynamically
        height: `${size}px`, // Adjusted height dynamically
        borderRadius: "50%",
        backgroundColor: bgColor,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        fontWeight: "bold",
        fontSize: `${size / 2.5}px`, // Font scales with size
        marginTop:`${topMargin}px`
      }}
    >
      {firstLetter}
    </div>
  );
};

