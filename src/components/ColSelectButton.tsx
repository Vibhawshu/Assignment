import { useRef, useState } from "react";
import { OverlayPanel } from "primereact/overlaypanel";
import { ChevronDown } from "lucide-react";

interface ButtonProps {
  onCustomSelect: (value: number) => void;
}

const ColSelectButton: React.FC<ButtonProps> = ({ onCustomSelect }) => {
  const op = useRef<OverlayPanel>(null);
  const [value, setValue] = useState("");

  const handleSubmit = () => {
    const intValue = parseInt(value);

    onCustomSelect(intValue);
    op.current?.hide();
  };

  return (
    <div className="">
      <button
        onClick={(e) => op.current?.toggle(e)}
        className="w-5 h-5 flex items-center justify-center text-gray-600 hover:text-gray-800 bg-transparent focus:outline-none"
      >
        <ChevronDown />
      </button>

      <OverlayPanel ref={op}>
        <div className="flex flex-col gap-3 p-3 w-56">
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Enter number"
          />
          <button type="submit" onClick={handleSubmit}>
            Submit
          </button>
        </div>
      </OverlayPanel>
    </div>
  );
};

export default ColSelectButton;
