interface SquareProps {
  size?: "small" | "large"; // Le "?" rend la prop optionnelle
}

// 1. Dictionnaire des styles selon la taille
const sizeConfig = {
  small: {
    grid: "grid-cols-6 gap-1",
    square: "w-20 h-20",
  },
  large: {
    grid: "grid-cols-6 gap-1",
    square: "w-24 h-24",
  },
};

export default function SquareEffect({ size = "large" }: SquareProps) {
  // 2. Récupération des classes correspondantes
  const currentStyle = sizeConfig[size];

  // 3. Création d'un tableau pour éviter de répéter 6 fois la même div
  const squares = Array.from({ length: 6 });

  return (
    <div className={`grid ${currentStyle.grid}`}>
      {squares.map((_, index) => (
        <div
          key={index}
          className={`${currentStyle.square} bg-secondary/10 border border-secondary/60 rounded-sm`}
        />
      ))}
    </div>
  );
}
