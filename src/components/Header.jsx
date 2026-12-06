import { PanelRightClose, Search } from "lucide-react";

function Header({ isSidebarOpen, onToggleSidebar }) {
  return (
    <div className="flex h-12 w-full items-center justify-between border-b border-gray-200 bg-white p-2 text-gray-800">
      <div className="flex  items-center space-x-2">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
          aria-expanded={isSidebarOpen}
          className="relative z-50 mr-1 cursor-pointer rounded p-1 text-gfg-green hover:bg-green-50"
        >
          <PanelRightClose className="size-6" />
        </button>
        <h1>DevSpace</h1>
      </div>
      <div className="flex items-center  relative">
        <ul className="flex flex-row space-x-4 items-center">
          <input
            type="text"
            placeholder="Search..."
            className="rounded border  border-gray-300 bg-white px-2 py-1 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gfg-green"
          />
          <Search className="absolute right-5 size-4  text-gfg-green" />
        </ul>
      </div>
    </div>
  );
}

export default Header;
