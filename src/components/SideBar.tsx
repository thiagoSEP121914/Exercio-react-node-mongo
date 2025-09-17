import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";
import {
  FaCashRegister,
  FaShoppingCart,
  FaBoxOpen,
  FaStore,
} from "react-icons/fa";

export default function SideBar() {
  const icons = [
    { icon: FaCashRegister, label: "Caixa", id: "caixa" },
    { icon: FaShoppingCart, label: "Vendas", id: "vendas" },
    { icon: FaBoxOpen, label: "Estoque", id: "estoque" },
    { icon: FaStore, label: "Filial", id: "filial" },
  ];

  return (
    <aside className="flex flex-col gap-6 p-2 bg-blue-50 shadow-2xl h-screen w-16 transition-all duration-300">
      <div className="h-2/4 flex flex-col mt-8">
        {icons.map(({ icon: Icon, label, id }) => (
          <div
            key={id}
            className="flex items-center justify-center cursor-pointer hover:bg-blue-100 p-3 rounded-lg transition-all hover:size-2.5"
            data-tooltip-id={id}
            data-tooltip-content={label}
          >
            <Icon size={28} className="text-blue-700" />
            <Tooltip id={id} />
          </div>
        ))}
      </div>
    </aside>
  );
}
