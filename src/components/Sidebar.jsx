import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  LayoutDashboard,
  Scale,
  FileText,
  MessageSquare,
  Users,
  Settings,
  Bot,
  DollarSign,
  Search,
  X,
} from "lucide-react";

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { user } = useSelector((state) => state.auth);

  const clientLinks = [
    { name: "Dashboard", path: "/client/dashboard", icon: LayoutDashboard },
    { name: "My Cases", path: "/client/cases", icon: Scale },
    { name: "Documents", path: "/client/documents", icon: FileText },
    { name: "Chat", path: "/client/chat", icon: MessageSquare },
    { name: "AI Assistant", path: "/client/ai-assistant", icon: Bot },
  ];

  const lawyerLinks = [
    { name: "Dashboard", path: "/lawyer/dashboard", icon: LayoutDashboard },
    { name: "Cases", path: "/lawyer/cases", icon: Scale },
    { name: "Documents", path: "/lawyer/documents", icon: FileText },
    { name: "Clients", path: "/lawyer/clients", icon: Users },
    { name: "Chat", path: "/lawyer/chat", icon: MessageSquare },
    { name: "AI Assistant", path: "/lawyer/ai-assistant", icon: Bot },
  ];

  const adminLinks = [
    { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
    { name: "User Management", path: "/admin/users", icon: Users },
    { name: "Cases Overview", path: "/admin/cases", icon: Scale },
    { name: "Search", path: "/admin/search", icon: Search },
  ];

  let links = [];
  if (user?.role === "client") links = clientLinks;
  else if (user?.role === "lawyer") links = lawyerLinks;
  else if (user?.role === "admin") links = adminLinks;

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-16 left-0 z-40 w-64 h-[calc(100vh-4rem)] bg-white border-r border-gray-200 transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="h-full overflow-y-auto p-4">
          {/* Close Button (Mobile) */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-100 lg:hidden"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Navigation Links */}
          <nav className="space-y-2">
            {links.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={onClose}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                    isActive(link.path)
                      ? "bg-indigo-600 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{link.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Footer Links */}
          <div className="mt-auto pt-4 border-t border-gray-200">
            <Link
              to="/settings"
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-3 text-gray-700 rounded-lg hover:bg-gray-100 transition"
            >
              <Settings className="w-5 h-5" />
              <span className="font-medium">Settings</span>
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
