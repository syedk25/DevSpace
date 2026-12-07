import { useState } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Header from "./components/Header";
import SideBar from "./components/SideBar";
import HtmlBasicStructure from "./Technologies/Html/HtmlBasicStructure";
import Technologies from "./Technologies/Technologies";
import Html from "./Technologies/Html/Html";
import SEO from "./Technologies/Html/SEO";
import Table from "./Technologies/Html/Table";
import Home from "./components/Home";
import UiComponents from "./UiComponents/UiComponents";
import Buttons from "./UiComponents/Buttons";
import Headers from "./UiComponents/Headers";
import Footers from "./UiComponents/Footers";
import Menus from "./UiComponents/Menus";
import Reactt from "./Technologies/React/Reactt";
import ReactIntro from "./Technologies/React/ReactIntro";
import ReactRouter from "./Technologies/React/ReactRouter";

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(56);

  return (
    <div className="h-screen overflow-hidden bg-gray-100">
      <Router>
        <div className="flex h-full">
          <SideBar width={isSidebarOpen} />
          <div className="flex min-h-0 min-w-0 flex-1 flex-col">
            <Header
              isSidebarOpen={isSidebarOpen}
              onToggleSidebar={() =>
                setIsSidebarOpen((prev) => (prev === 56 ? 0 : 56))
              }
            />
            <main className="min-h-0 flex-1 overflow-y-auto">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/technologies" element={<Technologies />}>
                {/* HTML Routes */}
                  <Route path="html" element={<Html />}>
                    <Route path="basic-structure" element={<HtmlBasicStructure />} />
                    <Route path="*" element={<Html />} />
                    <Route path="seo" element={<SEO />} />
                    <Route path="table" element={<Table />} />
                  </Route>

                  {/* React Routes */}
                  <Route path="react" element={<Reactt />}> 
                    <Route path="react-intro" element={<ReactIntro />} /> 
                    <Route path="react-router" element={<ReactRouter />} />
                  </Route>
                </Route>
                <Route path="/uicomponents" element={<UiComponents />}>
                  <Route path="buttons" element={<Buttons />} />
                  <Route path="headers" element={<Headers />} />
                  <Route path="footers" element={<Footers />} />
                  <Route path="menus" element={<Menus />} />
                </Route>
              </Routes>
            </main>
          </div>
        </div>
      </Router>
    </div>
  );
}

export default App;
