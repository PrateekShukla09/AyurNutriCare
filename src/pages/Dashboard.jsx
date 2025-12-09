import { Routes, Route } from "react-router-dom";
import DashboardSidebar from "@/components/DashboardSidebar";
import PatientProfile from "@/components/PatientProfile";


const Dashboard = () => {
  return (
    <div className="d-flex min-vh-100" style={{ backgroundColor: '#f8f9fa' }}>
      <DashboardSidebar />
      <div className="flex-grow-1 p-4">
        <Routes>
          <Route path="/" element={<DashboardOverview />} />
          <Route path="/patients" element={<PatientProfile />} />
          <Route path="/diet-plans" element={<DietPlans />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/food-database" element={<FoodDatabase />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </div>
  );
};

const DashboardOverview = () => (
  <div className="container-fluid">
    <div className="row mb-4">
      <div className="col-12">
        <h1 className="h2 fw-bold text-success">Dashboard Overview</h1>
        <p className="text-muted">Welcome to your Ayurvedic practice management system</p>
      </div>
    </div>
    
    <div className="row g-4">
      <div className="col-md-3">
        <div className="card border-0 shadow-sm h-100">
          <div className="card-body text-center">
            <div className="rounded-circle bg-success bg-opacity-10 d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '60px', height: '60px' }}>
              <span className="text-success fs-4">👥</span>
            </div>
            <h3 className="h4 fw-bold text-success">248</h3>
            <p className="text-muted mb-0">Total Patients</p>
          </div>
        </div>
      </div>
      
      <div className="col-md-3">
        <div className="card border-0 shadow-sm h-100">
          <div className="card-body text-center">
            <div className="rounded-circle bg-warning bg-opacity-10 d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '60px', height: '60px' }}>
              <span className="text-warning fs-4">📋</span>
            </div>
            <h3 className="h4 fw-bold text-warning">42</h3>
            <p className="text-muted mb-0">Active Diet Plans</p>
          </div>
        </div>
      </div>
      
      <div className="col-md-3">
        <div className="card border-0 shadow-sm h-100">
          <div className="card-body text-center">
            <div className="rounded-circle bg-info bg-opacity-10 d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '60px', height: '60px' }}>
              <span className="text-info fs-4">📅</span>
            </div>
            <h3 className="h4 fw-bold text-info">12</h3>
            <p className="text-muted mb-0">Today's Appointments</p>
          </div>
        </div>
      </div>
      
      <div className="col-md-3">
        <div className="card border-0 shadow-sm h-100">
          <div className="card-body text-center">
            <div className="rounded-circle bg-primary bg-opacity-10 d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '60px', height: '60px' }}>
              <span className="text-primary fs-4">📊</span>
            </div>
            <h3 className="h4 fw-bold text-primary">8,240</h3>
            <p className="text-muted mb-0">Food Items</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const DietPlans = () => (
  <div>
    <h2 className="fw-bold text-success mb-4">Diet Plans</h2>
    <p className="text-muted">Manage patient diet plans here...</p>
  </div>
);

const Appointments = () => (
  <div>
    <h2 className="fw-bold text-success mb-4">Appointments</h2>
    <p className="text-muted">Manage appointments here...</p>
  </div>
);

const FoodDatabase = () => (
  <div>
    <h2 className="fw-bold text-success mb-4">Food Database</h2>
    <p className="text-muted">Browse 8,000+ food items...</p>
  </div>
);

const Reports = () => (
  <div>
    <h2 className="fw-bold text-success mb-4">Reports</h2>
    <p className="text-muted">View analytics and reports...</p>
  </div>
);

const Notifications = () => (
  <div>
    <h2 className="fw-bold text-success mb-4">Notifications</h2>
    <p className="text-muted">Manage notifications...</p>
  </div>
);

const Settings = () => (
  <div>
    <h2 className="fw-bold text-success mb-4">Settings</h2>
    <p className="text-muted">Configure your preferences...</p>
  </div>
);

export default Dashboard;