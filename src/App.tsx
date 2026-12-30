import { AsciiPortrait } from "./Components/AsciiPortrait";
import Edi1 from "../public/edika.png";
import Edi2 from "../public/edi2.webp";
import Edi3 from "../public/edi3.webp";
import Edi4 from "../public/edi4.webp";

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
      <AsciiPortrait imageSrc={Edi1} width={100} caption="Эдиеха" />
      <AsciiPortrait imageSrc={Edi2} width={100} caption="Эдиеха" />
      <AsciiPortrait imageSrc={Edi3} width={100} caption="Эдиеха" />
      <AsciiPortrait imageSrc={Edi4} width={100} caption="Эдиеха" />
    </div>
  );
}
