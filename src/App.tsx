import { AsciiPortrait } from "./Components/AsciiPortrait";

export default function App() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column", // Выстраивает элементы друг под другом
        alignItems: "center", // Центрирует их по горизонтали
        gap: "32px", // Отступ между фотографиями
        padding: "40px",
      }}
    >
      <AsciiPortrait imageSrc="/edika.png" width={100} caption="Эдиеха" />
      <AsciiPortrait imageSrc="/edi2.webp" width={100} caption="Эдиеха" />
      <AsciiPortrait imageSrc="/edi3.webp" width={100} caption="Эдиеха" />
      <AsciiPortrait imageSrc="/edi4.webp" width={100} caption="Эдиеха" />
    </div>
  );
}
