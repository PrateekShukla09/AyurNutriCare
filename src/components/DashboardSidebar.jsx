import { NavLink } from "react-router-dom";

const DashboardSidebar = () => {
  const menuItems = [
    { title: "Dashboard", url: "/dashboard", icon: "📊" },
    { title: "Patients", url: "/dashboard/patients", icon: "👥" },
    { title: "Diet Plans", url: "/dashboard/diet-plans", icon: "📋" },
    { title: "Appointments", url: "/dashboard/appointments", icon: "📅" },
    { title: "Food Database", url: "/dashboard/food-database", icon: "🗄️" },
    { title: "Reports", url: "/dashboard/reports", icon: "📈" },
    { title: "Notifications", url: "/dashboard/notifications", icon: "🔔" },
    { title: "Settings", url: "/dashboard/settings", icon: "⚙️" },
  ];

  return (
    <aside className="bg-white border-end" style={{ width: '260px', minHeight: '100vh' }}>
      <div className="p-4 border-bottom">
        <NavLink to="/" className="text-decoration-none text-dark">
          <div className="d-flex align-items-center">
            <div
              className="rounded-circle d-flex align-items-center justify-content-center me-2" style={{ width: "32px",height: "32px",background: "linear-gradient(135deg, #059669, #d97706)",}}>
              <span className="text-white">❤️</span>
            </div>
            <span className="h5 fw-bold mb-0">AyurNutriCare</span>
          </div>
        </NavLink>
      </div>
      <nav className="p-3">
        {menuItems.map((item) => (
          <NavLink
            key={item.title}
            to={item.url}
            className={({ isActive }) =>
              `d-flex align-items-center text-decoration-none p-3 rounded mb-2 transition-all ${
                isActive
                  ? "text-white"
                  : "text-dark"
              }`
            }
            style={({ isActive }) => ({
              background: isActive 
                ? 'linear-gradient(135deg, #059669, #d97706)' 
                : 'transparent',
              transition: 'all 0.2s ease'
            })}
            onMouseEnter={(e) => {
              if (!e.currentTarget.classList.contains('active')) {
                e.currentTarget.style.backgroundColor = '#f8f9fa';
              }
            }}
            onMouseLeave={(e) => {
              if (!e.currentTarget.classList.contains('active')) {
                e.currentTarget.style.backgroundColor = 'transparent';
              }
            }}
          >
            <span className="me-3 fs-5">{item.icon}</span>
            <span className="fw-medium">{item.title}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default DashboardSidebar;