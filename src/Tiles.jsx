const modules = import.meta.glob("./assets/*.png", { eager: true });

const images = Object.entries(modules).map(([path, mod]) => {
  const name = path.split("/").pop().replace(".png", "");

  return {
    name: name,
    image: mod.default,
  };
});

export default function Tiles({ image, onClick, isMatched, isSelected }) {
  return (
    <button
      className={`logo-btn 
        ${isMatched ? "matched" : ""} 
        ${isSelected ? "selected" : ""}
      `}
      onClick={onClick}
      disabled={isMatched}
    >
      <img src={image} alt="logo" />
    </button>
  );
}

export { images };
