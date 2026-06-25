import {
  LayoutDashboard,
  Users,
  Store,
  RefreshCw,
  FileText,
  Settings,
  LogOut,
} from "lucide-react";

function Sidebar({ menu, setMenu, handleLogout }) {
  const menus = [
    {
      key: "dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      key: "pendamping",
      label: "Pendamping",
      icon: <Users size={20} />,
    },
    {
      key: "usaha",
      label: "Pelaku Usaha",
      icon: <Store size={20} />,
    },
    {
      key: "sinkron",
      label: "Sinkronisasi",
      icon: <RefreshCw size={20} />,
    },
    {
      key: "laporan",
      label: "Laporan",
      icon: <FileText size={20} />,
    },
    {
      key: "pengaturan",
      label: "Pengaturan",
      icon: <Settings size={20} />,
    },
  ];

  return (
    <aside className="w-72 bg-green-700 text-white flex flex-col">

      <div className="p-6 border-b border-green-600">

        <h1 className="text-3xl font-bold">
          HALALKU
        </h1>

        <p className="text-sm text-green-100">
          by ZZONIX Cipta Solusi
        </p>

      </div>

      <div className="flex-1 p-3">

        {menus.map((item) => (

          <button
            key={item.key}
            onClick={() => setMenu(item.key)}
            className={`w-full flex items-center gap-3 p-3 rounded-lg mb-2 transition

            ${
              menu === item.key
                ? "bg-white text-green-700 font-semibold"
                : "hover:bg-green-600"
            }
            `}
          >
            {item.icon}
            {item.label}
          </button>

        ))}

      </div>

      <div className="p-3 border-t border-green-600">

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-red-600"
        >
          <LogOut size={20} />
          Logout
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;