
import {
  LayoutDashboard,
  Inbox,
  Users,
  Bot,
  ClipboardCheck,
  Settings,
} from "lucide-react";

import "./Sidebar.css";

const navigationSections = [
  {
    title: "WORKSPACE",
    items: [
      { label: "Overview", icon: LayoutDashboard },
      { label: "Requests", icon: Inbox },
      { label: "Customers", icon: Users },
      { label: "AI Activity", icon: Bot },
      { label: "Approvals", icon: ClipboardCheck },
    ],
  },
  {
    title: "PREFERENCES",
    items: [
      { label: "Settings", icon: Settings },
    ],
  },
];

function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-logo">OD</div>

        <div className="sidebar-brand-copy">
          <h2>OpsDesk AI</h2>
          <span>Operations Platform</span>
        </div>
      </div>

      <nav className="sidebar-navigation" aria-label="Main navigation">
        {navigationSections.map((section) => (
          <div className="sidebar-section" key={section.title}>
            <p className="sidebar-section-label">
              {section.title}
            </p>

            <div className="sidebar-links">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.label;

                return (
                  <button
                    key={item.label}
                    type="button"
                    className={`sidebar-link ${
                      isActive ? "active" : ""
                    }`}
                    onClick={() => onNavigate(item.label)}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <Icon size={18} strokeWidth={2} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <span className="system-indicator" />

        <div>
          <strong>System Environment</strong>
          <span>Local development</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
