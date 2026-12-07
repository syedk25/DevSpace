import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { technologies } from "../data/sidebar";
import { uiComponents } from "../data/sidebar"; 

function SideBar({ width }) {
  const navigate = useNavigate();
  const [openFolderIndex, setOpenFolderIndex] = useState(null);
  const [isTechnologyOpen, setIsTechnologyOpen] = useState(true);

  return (
    <aside
      style={{ width: `calc(var(--spacing) * ${width})` }}
      className="h-screen shrink-0 overflow-hidden bg-gfg-green text-white transition-[width] duration-300 ease-in-out"
    >
      <h1 className="text-xs font-semibold uppercase tracking-wider text-gray-400 px-2 py-1.5">
        Explorer
      </h1>
      {/* Technology Navigations */}
      <nav aria-label="Technology navigation" className="p-2">
        <button
          type="button"
          aria-expanded={isTechnologyOpen}
          onClick={() => {
            setIsTechnologyOpen((open) => !open);
            navigate("/technologies");
          }}
          className="w-full rounded bg-gfg-green-dark  p-2 text-left hover:bg-gfg-green-light"
        >
          {isTechnologyOpen ? "▼ 📁" : "▶ 📁"} Technologies
        </button>
        {isTechnologyOpen && (
          <ul className="space-y-1 pt-1 ml-2 border-l border-white/20 pl-2">
            {technologies.map((item, index) => (
              <li key={`${item.name}-${index}`}>
                <button
                  type="button"
                  aria-expanded={openFolderIndex === index}
                  onClick={() => {
                    setOpenFolderIndex((current) =>
                      current === index ? null : index,
                    );
                    navigate(item.link);
                  }}
                  className="w-full cursor-pointer rounded px-2 py-1 text-left hover:bg-white/10"
                >
                  {openFolderIndex === index ? "▼ 📁" : "▶ 📁"} {item.name}
                </button>
                {openFolderIndex === index && item.topics?.length > 0 && (
                  <ul className="ml-4 border-l border-white/20 pl-2">
                    {item.topics.map((topic, topicIndex) => (
                      <li key={`${topic.name}-${topicIndex}`}>
                        <button
                          type="button"
                          onClick={() => navigate(topic.link)}
                          className="w-full rounded px-2 py-1 text-left hover:bg-white/10"
                        >
                          📄 {topic.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        )}
      </nav>

      {/* UI Components */}
      <nav aria-label="UI Components navigation" className="p-2">
        <button
          type="button"
          aria-expanded={openFolderIndex === "uiComponents"}
          onClick={() => {
            setOpenFolderIndex((current) =>
              current === "uiComponents" ? null : "uiComponents",
            );
            navigate("/uicomponents");
          }}
          className="w-full rounded bg-gfg-green-dark p-2 text-left hover:bg-gfg-green-light"
        >
          {openFolderIndex === "uiComponents" ? "▼ 📁" : "▶ 📁"} UI Components
        </button>
        {openFolderIndex === "uiComponents" && (
          <ul className="space-y-1 pt-1 ml-2 border-l border-white/20 pl-2">
            <li>
              <button
                type="button"
                onClick={() => navigate("/uicomponents/buttons")}
                className="w-full rounded px-2 py-1 text-left hover:bg-white/10"
              >
                📄 Buttons
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigate("/uicomponents/headers")}
                className="w-full rounded px-2 py-1 text-left hover:bg-white/10"
              >
                📄 Headers
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigate("/uicomponents/footers")}
                className="w-full rounded px-2 py-1 text-left hover:bg-white/10"
              >
                📄 Footers
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigate("/uicomponents/menus")}
                className="w-full rounded px-2 py-1 text-left hover:bg-white/10"
              >
                📄 Menus
              </button>
            </li>
          </ul>
        )}
      </nav>
    </aside>
  );
}

export default SideBar;
