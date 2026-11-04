import ProfileBadge from "./ProfileBadge";
import LoginButton from "./LoginButton";
import SidebarItem from "./SidebarItem";

const menuItems = [
  { id: 1, label: "Início", iconClass: "bg-zinc-300" },
  { id: 2, label: "Buscar", iconClass: "bg-zinc-300" },
  { id: 3, label: "Biblioteca", iconClass: "bg-zinc-300" },
];

function Sidebar() {
  return (
    <aside className="flex gap-6 flex-col">
      <div className="flex gap-6 flex-col items-center mt-5">
        <ProfileBadge />
        <LoginButton />
      </div>

      <nav className="flex flex-col gap-6 ml-4">
        {menuItems.map((item) => (
          <SidebarItem
            key={item.id}
            label={item.label}
            iconClass={item.iconClass}
          />
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;