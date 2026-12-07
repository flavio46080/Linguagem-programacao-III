import { NavLink } from "react-router-dom";

// NavLink sabe se a rota está ativa (isActive) e troca a cor do item
function SidebarItem({ label, icon: Icon, to }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `flex items-center gap-4 hover:text-white transition-colors font-semibold ${isActive ? "text-white" : "text-zinc-400"}`
      }
    >
      <Icon className="text-2xl" />
      {label}
    </NavLink>
  );
}

export default SidebarItem;
