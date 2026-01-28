import React, { useState } from "react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import dashLogo from "../assets/dash_logo1.png";
import activedp from "../assets/activeDP1.png";
import totalworkforce from "../assets/Team.png";
import equipments from "../assets/Equipments.png";
import budgetused from "../assets/Budget.png";

const Dashboard = ({ onLogout }) => {
  const [selectedProject, setSelectedProject] = useState("All Projects");
  const [selectedSite, setSelectedSite] = useState("All Sites");
  const [selectedPeriod, setSelectedPeriod] = useState("This Month");
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // User Profile Data
  const userProfile = {
    name: "Binod",
    email: "admin@pmc.com",
    role: "Project Manager",
    phone: "+91 81282929788",
    avatar: "👤",
  };

  // Data for Cost & Budget Performance
  const costBudgetData = [
    { month: "Jan", plannedBudget: 20, actualCost: 18 },
    { month: "Feb", plannedBudget: 25, actualCost: 22 },
    { month: "Mar", plannedBudget: 30, actualCost: 28 },
    { month: "Apr", plannedBudget: 35, actualCost: 32 },
    { month: "May", plannedBudget: 42, actualCost: 40 },
    { month: "Jun", plannedBudget: 48, actualCost: 45 },
  ];

  // Data for Project Quality Status
  const qualityData = [
    { name: "Excellent", value: 62 },
    { name: "Good", value: 28 },
    { name: "At Risk", value: 10 },
  ];

  const COLORS = ["#1e7e74", "#f4c430", "#dc3545"];

  // Equipment status data
  const equipmentData = [
    {
      id: 1,
      equipment: "Crane #12",
      site: "Pune",
      status: "Active",
      lastService: "5 days ago",
    },
    {
      id: 2,
      equipment: "JCB #08",
      site: "Nashik",
      status: "Idle",
      lastService: "15 days ago",
    },
    {
      id: 3,
      equipment: "Excavator #21",
      site: "Pune",
      status: "Active",
      lastService: "10 days ago",
    },
    {
      id: 4,
      equipment: "Concrete Mixer #03",
      site: "Pune",
      status: "Maintenance",
      lastService: "8 days ago",
    },
    {
      id: 5,
      equipment: "Generator #05",
      site: "Nashik",
      status: "Active",
      lastService: "8 days ago",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "#1e7e74";
      case "Idle":
        return "#f4c430";
      case "Maintenance":
        return "#dc3545";
      default:
        return "#6c757d";
    }
  };
  const maxQuality = qualityData.reduce((prev, current) =>
    current.value > prev.value ? current : prev,
  );

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <button
            style={styles.backButton}
            onClick={onLogout}
            title="Back to Login"
          >
            ← Back
          </button>
          <img src={dashLogo} alt="PMC Construction" style={styles.dashLogo} />
        </div>
        <div style={styles.headerRight}>
          <select
            style={styles.dropdown}
            value={selectedProject}
            onChange={(e) => setSelectedProject(e.target.value)}
          >
            <option>All Projects</option>
            <option>Project A</option>
            <option>Project B</option>
          </select>
          <select
            style={styles.dropdown}
            value={selectedSite}
            onChange={(e) => setSelectedSite(e.target.value)}
          >
            <option>All Sites</option>
            <option>Pune</option>
            <option>Nashik</option>
          </select>
          <select
            style={styles.dropdown}
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
          >
            <option>This Month</option>
            <option>Last Month</option>
            <option>This Year</option>
          </select>
          <div style={styles.userProfileContainer}>
            <div
              style={styles.userProfile}
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            >
              {userProfile.avatar}
            </div>
            {showProfileMenu && (
              <div style={styles.profileDropdown}>
                <div style={styles.profileHeader}>
                  <div style={styles.profileAvatar}>{userProfile.avatar}</div>
                  <div>
                    <h4 style={styles.profileName}>{userProfile.name}</h4>
                    <p style={styles.profileRole}>{userProfile.role}</p>
                  </div>
                </div>
                <div style={styles.profileDivider}></div>
                <div style={styles.profileDetails}>
                  <div style={styles.profileField}>
                    <span style={styles.profileFieldLabel}>Email:</span>
                    <span style={styles.profileFieldValue}>{userProfile.email}</span>
                  </div>
                  <div style={styles.profileField}>
                    <span style={styles.profileFieldLabel}>Phone:</span>
                    <span style={styles.profileFieldValue}>{userProfile.phone}</span>
                  </div>
                </div>
                <div style={styles.profileDivider}></div>
                <button
                  style={styles.logoutBtn}
                  onClick={onLogout}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={styles.main}>
        {/* Stats Cards */}
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <h3 style={styles.statLabel}>
              {" "}
              <img
                src={activedp}
                alt="Active DP"
                style={{
                  width: "45px",
                  height: "40px",
                  objectFit: "contain",
                }}
              />
              <br />
              Active DP
            </h3>
            <p style={styles.statValue}>128</p>
            <p style={styles.statChange}>+12 today</p>
          </div>

          <div style={styles.statCard}>
            <h3 style={styles.statLabel}>
              <img
                src={totalworkforce}
                alt="Total Workforce"
                style={{
                  width: "40px",
                  height: "45px",
                  objectFit: "contain",
                }}
              />{" "}
              <br /> Total Workforce
            </h3>
            <p style={styles.statValue}>86</p>
            <p style={styles.statDetails}>
              <span>Site Engineers: 24</span>
              <span>Coordinators: 18</span>
              <span>Team Leads: 12</span>
            </p>
          </div>

          <div style={styles.statCard}>
            <h3 style={styles.statLabel}>
              <img
                src={equipments}
                alt="Equipments"
                style={{
                  width: "40px",
                  height: "40px",
                  objectFit: "contain",
                }}
              />{" "}
              <br /> Equipments
            </h3>
            <p style={styles.statValue}>42</p>
            <p style={styles.statDetails}>
              <span>Active: 36</span>
              <span>Idle: 6</span>
            </p>
          </div>

          <div style={styles.statCard}>
            <h3 style={styles.statLabel}>
              <img
                src={budgetused}
                alt="Budget Used"
                style={{
                  width: "40px",
                  height: "40px",
                  objectFit: "contain",
                }}
              />{" "}
              <br /> Budget Used
            </h3>
            <p style={styles.statValue}>₹4.2Cr / ₹6Cr</p>
            <div style={styles.progressBar}>
              <div style={styles.progressFill}></div>
            </div>
            <p style={styles.progressText}>70%</p>
          </div>
        </div>

        {/* Charts Section */}
        <div style={styles.chartsGrid}>
          {/* Quality Status Pie Chart */}
          <div style={styles.chartCard}>
            <h2 style={styles.chartTitle}>Project Quality Status</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={qualityData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {qualityData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index]} />
                  ))}
                </Pie>

                {/* ✅ DYNAMIC CENTER VALUE (MAX) */}
                <text
                  x="50%"
                  y="50%"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  style={{
                    fontSize: "26px",
                    fontWeight: "700",
                    fill: "#1e7e74",
                  }}
                >
                  {maxQuality.value}%
                </text>

                <text
                  x="50%"
                  y="57%"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  style={{
                    fontSize: "14px",
                    fontWeight: "600",
                    fill: "#666",
                    textTransform: "capitalize",
                  }}
                >
                  {maxQuality.name}
                </text>

                <Tooltip formatter={(value) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>

            <div style={styles.legendContainer}>
              {qualityData.map((item, index) => (
                <div key={index} style={styles.legendItem}>
                  <div
                    style={{
                      ...styles.legendColor,
                      backgroundColor: COLORS[index],
                    }}
                  ></div>
                  <span
                    style={{
                      fontSize: "18px",
                      fontWeight: "300",
                    }}
                  >
                    {item.name} {item.value}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Cost & Budget Performance Bar Chart */}
          <div style={styles.chartCard}>
            <h2 style={styles.chartTitle}>Cost & Budget Performance</h2>
           <ResponsiveContainer width="100%" height={300}>
  <BarChart data={costBudgetData}>
    <CartesianGrid strokeDasharray="3 3" />

    <XAxis
      dataKey="month"
      tick={{ fontSize: 14, fontWeight: 600 }}
    />

    <YAxis
      tick={{ fontSize: 14, fontWeight: 600 }}
    />

    <Tooltip
      formatter={(value) => `₹${value}Cr`}
      contentStyle={{
        fontSize: "14px",
        fontWeight: "600",
      }}
      labelStyle={{
        fontWeight: "700",
      }}
    />

    <Legend
      wrapperStyle={{
        fontSize: "16px",
        fontWeight: "700",
      }}
    />

    <Bar
      dataKey="plannedBudget"
      stackId="a"
      fill="#1e7e74"
      name="Planned Budget"
    />

    <Bar
      dataKey="actualCost"
      stackId="a"
      fill="#f4c430"
      name="Actual Cost"
    />
  </BarChart>
</ResponsiveContainer>

          </div>
        </div>

        {/* Equipment Status Table */}
        <div style={styles.tableCard}>
          <h2 style={styles.chartTitle}>Project Equipment Status</h2>
          <table style={styles.table}>
            <thead>
              <tr style={styles.tableHeader}>
                <th style={styles.tableCell}>Equipment</th>
                <th style={styles.tableCell}>Site</th>
                <th style={styles.tableCell}>Status</th>
                <th style={styles.tableCell}>Last Service</th>
              </tr>
            </thead>
            <tbody>
              {equipmentData.map((item) => (
                <tr key={item.id} style={styles.tableRow}>
                  <td style={styles.tableCell}>{item.equipment}</td>
                  <td style={styles.tableCell}>{item.site}</td>
                  <td style={styles.tableCell}>
                    <span
                      style={{
                        ...styles.statusBadge,
                        backgroundColor: getStatusColor(item.status),
                      }}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td style={styles.tableCell}>{item.lastService}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Health Status Cards */}
        <div style={styles.healthGrid}>
          <div style={styles.healthCard}>
            <h3 style={styles.healthTitle}>Project Health</h3>
            <div style={styles.healthItem}>
              <span style={styles.healthLabel}>Schedule</span>
              <span style={{ ...styles.healthStatus, color: "#1e7e74" }}>
                ● On Track
              </span>
            </div>
            <div style={styles.healthItem}>
              <span style={styles.healthLabel}>Budget</span>
              <span style={{ ...styles.healthStatus, color: "#f4c430" }}>
                ● Slight Risk
              </span>
            </div>
            <div style={styles.healthItem}>
              <span style={styles.healthLabel}>Quality</span>
              <span style={{ ...styles.healthStatus, color: "#1e7e74" }}>
                ● Good
              </span>
            </div>
            <div style={styles.healthItem}>
              <span style={styles.healthLabel}>Safety</span>
              <span style={{ ...styles.healthStatus, color: "#1e7e74" }}>
                ● Compliant
              </span>
            </div>
          </div>

          <div style={styles.healthCard}>
            <h3 style={styles.healthTitle}>Project Health</h3>
            <div style={styles.healthItem}>
              <span style={styles.healthLabel}>Schedule</span>
              <span style={{ ...styles.healthStatus, color: "#1e7e74" }}>
                ● On Track
              </span>
            </div>
            <div style={styles.healthItem}>
              <span style={styles.healthLabel}>Budget</span>
              <span style={{ ...styles.healthStatus, color: "#f4c430" }}>
                ● Slight Risk
              </span>
            </div>
            <div style={styles.healthItem}>
              <span style={styles.healthLabel}>Quality</span>
              <span style={{ ...styles.healthStatus, color: "#1e7e74" }}>
                ● Good
              </span>
            </div>
            <div style={styles.healthItem}>
              <span style={styles.healthLabel}>Safety</span>
              <span style={{ ...styles.healthStatus, color: "#1e7e74" }}>
                ● Compliant
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f5f5f5",
    fontFamily: '"Montserrat", sans-serif',
  },
  header: {
    backgroundColor: "#fff",
    padding: "20px 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    fontFamily: '"Montserrat", sans-serif',
  },
  headerLeft: {
    fontSize: "18px",
    fontWeight: "bold",
    color: "#1e7e74",
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },
  backButton: {
    padding: "8px 16px",
    backgroundColor: "#1e7e74",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600",
    fontFamily: '"Montserrat", sans-serif',
    transition: "all 0.3s ease",
  },
  logo: {
    margin: 0,
  },
  dashLogo: {
    height: "40px",
    width: "200px",
    cursor: "pointer",
  },
  headerRight: {
    display: "flex",
    gap: "15px",
    alignItems: "center",
  },
  dropdown: {
    padding: "8px 12px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    backgroundColor: "#fff",
    cursor: "pointer",
    fontSize: "14px",
  },
  userProfile: {
    fontSize: "24px",
    cursor: "pointer",
  },
  main: {
    padding: "40px",
    maxWidth: "1400px",
    margin: "0 auto",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    marginBottom: "40px",
  },
  statCard: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  statLabel: {
    fontSize: "14px",
    color: "#666",
    margin: "0 0 10px 0",
    fontWeight: "600",
  },
  statValue: {
    fontSize: "32px",
    fontWeight: "bold",
    color: "#1e7e74",
    margin: "0",
  },
  statChange: {
    fontSize: "12px",
    color: "#999",
    margin: "5px 0 0 0",
  },
  statDetails: {
    fontSize: "12px",
    color: "#666",
    margin: "10px 0 0 0",
    display: "flex",
    flexDirection: "column",
    gap: "5px",
  },
  progressBar: {
    width: "100%",
    height: "8px",
    backgroundColor: "#eee",
    borderRadius: "4px",
    marginTop: "10px",
    overflow: "hidden",
  },
  progressFill: {
    width: "70%",
    height: "100%",
    backgroundColor: "#1e7e74",
  },
  progressText: {
    fontSize: "12px",
    color: "#1e7e74",
    fontWeight: "bold",
    marginTop: "8px",
  },
  chartsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(500px, 1fr))",
    gap: "20px",
    marginBottom: "40px",
  },
  chartCard: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  chartTitle: {
    fontSize: "18px",
    fontWeight: "bold",
    color: "#333",
    margin: "0 0 20px 0",
  },
  legendContainer: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    marginTop: "20px",
  },
  legendItem: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "14px",
  },
  legendColor: {
    width: "12px",
    height: "12px",
    borderRadius: "2px",
  },
  tableCard: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    marginBottom: "40px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  tableHeader: {
    backgroundColor: "#f9f9f9",
    borderBottom: "2px solid #ddd",
  },
  tableRow: {
    borderBottom: "1px solid #eee",
  },
  tableCell: {
    padding: "12px",
    textAlign: "left",
    fontSize: "14px",
    color: "#333",
  },
  statusBadge: {
    padding: "4px 12px",
    borderRadius: "12px",
    color: "#fff",
    fontSize: "12px",
    fontWeight: "600",
  },
  healthGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "20px",
  },
  healthCard: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  healthTitle: {
    fontSize: "16px",
    fontWeight: "bold",
    color: "#333",
    margin: "0 0 20px 0",
  },
  healthItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "12px 0",
    borderBottom: "1px solid #eee",
    fontSize: "14px",
  },
  healthLabel: {
    color: "#666",
    fontWeight: "500",
  },
  healthStatus: {
    fontWeight: "600",
  },
  userProfileContainer: {
    position: "relative",
    cursor: "pointer",
  },
  userProfile: {
    fontSize: "24px",
    cursor: "pointer",
    padding: "8px 12px",
    borderRadius: "6px",
    transition: "all 0.3s ease",
    backgroundColor: "transparent",
  },
  profileDropdown: {
    position: "absolute",
    top: "45px",
    right: "0",
    backgroundColor: "#fff",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
    minWidth: "280px",
    zIndex: 1000,
    fontFamily: '"Montserrat", sans-serif',
  },
  profileHeader: {
    display: "flex",
    gap: "12px",
    padding: "16px",
    alignItems: "center",
  },
  profileAvatar: {
    fontSize: "32px",
    minWidth: "50px",
    textAlign: "center",
  },
  profileName: {
    margin: "0",
    fontSize: "16px",
    fontWeight: "700",
    color: "#333",
  },
  profileRole: {
    margin: "4px 0 0 0",
    fontSize: "12px",
    color: "#999",
    fontWeight: "500",
  },
  profileDivider: {
    height: "1px",
    backgroundColor: "#eee",
  },
  profileDetails: {
    padding: "12px 16px",
  },
  profileField: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    marginBottom: "12px",
  },
  profileFieldLabel: {
    fontSize: "12px",
    color: "#999",
    fontWeight: "600",
    textTransform: "uppercase",
  },
  profileFieldValue: {
    fontSize: "14px",
    color: "#333",
    fontWeight: "500",
  },
  logoutBtn: {
    width: "100%",
    padding: "12px 16px",
    backgroundColor: "#dc3545",
    color: "#fff",
    border: "none",
    borderBottomLeftRadius: "8px",
    borderBottomRightRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    fontFamily: '"Montserrat", sans-serif',
  },
};

export default Dashboard;
