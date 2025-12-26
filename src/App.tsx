import { useState } from "react";
import "./App.css";
import SlotSpinner from "./SlotSpinner";

const names = ["ประยุทธ์", "ธนาธร", "ปิยบุตร", "ชัชชาติ", "อภิสิทธิ์"];

function App() {
  const [targetIndex, setTargetIndex] = useState<number | null>(null);
  const [spinKey, setSpinKey] = useState(0);

  const handleSpin = () => {
    setTargetIndex(Math.floor(Math.random() * names.length));
    setSpinKey((prev) => prev + 1);
  };

  return (
    <>
      <SlotSpinner names={names} targetIndex={targetIndex} spinKey={spinKey} />

      <button onClick={handleSpin} style={{ marginTop: "20px" }}>
        Random
      </button>
    </>
  );
}

export default App;
