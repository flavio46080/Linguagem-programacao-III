import { IoHome, IoSearch, IoLibrary, IoHeart } from "react-icons/io5";
import ProfileBadge from "./ProfileBadge";
import SidebarItem from "./SidebarItem";

const menuItems = [
  { id: 1, label: "Início", icon: IoHome, to: "/" },
  { id: 2, label: "Buscar", icon: IoSearch, to: "/buscar" },
  { id: 3, label: "Biblioteca", icon: IoLibrary, to: "/biblioteca" },
  { id: 4, label: "Curtidas", icon: IoHeart, to: "/curtidas" },
];

function Sidebar() {
  return (
    <aside className="flex gap-6 flex-col">
      <div className="flex gap-6 flex-col items-center mt-5">
        <ProfileBadge />
      </div>

      <nav className="flex flex-col gap-6 ml-4">
        {menuItems.map((item) => (
          <SidebarItem
            key={item.id}
            label={item.label}
            icon={item.icon}
            to={item.to}
          />
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
