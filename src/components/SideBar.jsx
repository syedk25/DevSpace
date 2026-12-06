function SideBar({ width }) {
  return (
    <aside 
      style={{ width: `calc(var(--spacing) * ${width})` }}
      className="h-screen shrink-0 overflow-hidden bg-gfg-green text-white transition-[width] duration-300 ease-in-out"
    >
      <div className="p-4">SideBar</div>
    </aside>
  );
}

export default SideBar;
