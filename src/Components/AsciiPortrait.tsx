import React, { useEffect, useState } from "react";

interface AsciiPortraitProps {
  imageSrc: string;
  width?: number; // Чем больше, тем выше чёткость (оптимально 140–200)
  fontSize?: number; // Размер шрифта в px (меньше шрифт = плотнее картинка)
  caption?: string;
}

interface ColoredChar {
  char: string;
  color: string;
}

// Расширенная палитра (28 градаций) для плавных переходов теней и мелких деталей
const ASCII_CHARS =
  " .'`^\",:;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$";

export const AsciiPortrait: React.FC<AsciiPortraitProps> = ({
  imageSrc,
  width = 160,
  fontSize = 5,
  caption = "ТВОЁ ИМЯ",
}) => {
  const [grid, setGrid] = useState<ColoredChar[][]>([]);
  const [isColored, setIsColored] = useState<boolean>(false);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.src = imageSrc;

    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Точный расчёт пропорций под любой fontSize + letterSpacing: 0.5px
      const charWidth = fontSize * 0.6 + 0.5;
      const charHeight = fontSize;
      const charAspectRatio = charWidth / charHeight;

      const aspectRatio = img.height / img.width;
      const height = Math.round(width * aspectRatio * charAspectRatio);

      canvas.width = width;
      canvas.height = height;

      // Отключаем сглаживание при сжатии, чтобы сохранить резкость мелких деталей
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, 0, 0, width, height);

      const imageData = ctx.getImageData(0, 0, width, height).data;
      const parsedGrid: ColoredChar[][] = [];

      for (let y = 0; y < height; y++) {
        const row: ColoredChar[] = [];
        for (let x = 0; x < width; x++) {
          const index = (y * width + x) * 4;
          const r = imageData[index];
          const g = imageData[index + 1];
          const b = imageData[index + 2];
          const a = imageData[index + 3];

          if (a < 50) {
            row.push({ char: " ", color: "transparent" });
            continue;
          }

          // Формула яркости + усиленный микроконтраст (1.35) для чётких черт лица
          let brightness = 0.299 * r + 0.587 * g + 0.114 * b;
          brightness = Math.min(
            255,
            Math.max(0, (brightness - 128) * 1.35 + 128)
          );

          const charIndex = Math.floor(
            (brightness / 255) * (ASCII_CHARS.length - 1)
          );

          const boost = 1.15;
          const brightR = Math.min(255, Math.round(r * boost));
          const brightG = Math.min(255, Math.round(g * boost));
          const brightB = Math.min(255, Math.round(b * boost));

          row.push({
            char: ASCII_CHARS[charIndex],
            color: `rgb(${brightR}, ${brightG}, ${brightB})`,
          });
        }
        parsedGrid.push(row);
      }

      setGrid(parsedGrid);
    };
  }, [imageSrc, width, fontSize]);

  return (
    <div
      onClick={() => setIsColored((prev) => !prev)}
      title="Нажми, чтобы переключить цвет"
      style={{
        backgroundColor: "#0e131f",
        color: "#dbe4ff",
        padding: "28px",
        display: "inline-block",
        borderRadius: "8px",
        fontFamily: '"Courier New", Courier, monospace',
        cursor: "pointer",
      }}
    >
      <pre
        style={{
          margin: 0,
          fontSize: `${fontSize}px`,
          lineHeight: `${fontSize}px`,
          letterSpacing: "0.5px",
          fontFamily: '"Courier New", Courier, monospace',
          userSelect: "none",
        }}
      >
        {grid.map((row, rowIndex) => (
          <div key={rowIndex}>
            {row.map((cell, cellIndex) => (
              <span
                key={cellIndex}
                style={{
                  color: isColored ? cell.color : "#dbe4ff",
                  transition: "color 0.4s ease",
                }}
              >
                {cell.char}
              </span>
            ))}
          </div>
        ))}
      </pre>

      {caption && (
        <div
          style={{
            marginTop: "18px",
            fontSize: "13px",
            letterSpacing: "2px",
            textTransform: "uppercase",
            color: "#ffffff",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span>{caption}</span>
          <span style={{ fontSize: "10px", opacity: 0.5 }}>
            {isColored ? "[COLOR]" : "[MONO]"}
          </span>
        </div>
      )}
    </div>
  );
};
