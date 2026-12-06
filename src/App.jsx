import { useState } from "react";
import Header from "./components/Header";
import SideBar from "./components/SideBar";
import Content from "./components/Content";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(56);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex">
        <SideBar width={isSidebarOpen} />
        <div className="flex-1">
          <Header
            isSidebarOpen={isSidebarOpen}
            onToggleSidebar={() =>
              setIsSidebarOpen((prev) => (prev === 56 ? 0 : 56))
            }
          />
          <Content />
        </div>
      </div>
    </div>
  );
}

export default App;
