import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const username = localStorage.getItem("username");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/");
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.logo}>A</div>
        <h1 style={styles.brand}>AllTrak Admin</h1>
        <div style={styles.right}>
          <span style={styles.username}>{username}</span>
          <button style={styles.logoutBtn} onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div style={styles.body}>
        <h2 style={styles.welcome}>Welcome back 👋</h2>
        <p style={styles.sub}>What would you like to do today?</p>

        <div style={styles.cards}>
          <div style={styles.card} onClick={() => navigate("/riders/add")}>
            <div style={styles.cardIcon}>➕</div>
            <h3 style={styles.cardTitle}>Rider Onboarding</h3>
            <p style={styles.cardDesc}>
              Add a new rider to the system with full details
            </p>
          </div>

          <div style={styles.card} onClick={() => navigate("/riders/list")}>
            <div style={styles.cardIcon}>📋</div>
            <h3 style={styles.cardTitle}>Rider List</h3>
            <p style={styles.cardDesc}>View and manage all registered riders</p>
          </div>
          <div style={styles.card} onClick={() => navigate("/companies/add")}>
            <div style={styles.cardIcon}>🏢</div>
            <h3 style={styles.cardTitle}>Add Company</h3>
            <p style={styles.cardDesc}>Register a new company in the system</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f8fafc",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "16px 32px",
    background: "#fff",
    boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
  },
  logo: {
    width: "36px",
    height: "36px",
    borderRadius: "8px",
    background: "#0ea5e9",
    color: "#fff",
    fontSize: "18px",
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  brand: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#1e293b",
    flex: 1,
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },
  username: {
    fontSize: "13px",
    color: "#64748b",
  },
  logoutBtn: {
    padding: "7px 16px",
    borderRadius: "8px",
    border: "1px solid #e2e8f0",
    background: "#fff",
    color: "#ef4444",
    fontSize: "13px",
    fontWeight: "500",
    cursor: "pointer",
  },
  body: {
    maxWidth: "800px",
    margin: "60px auto",
    padding: "0 24px",
  },
  welcome: {
    fontSize: "26px",
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: "8px",
  },
  sub: {
    fontSize: "15px",
    color: "#64748b",
    marginBottom: "40px",
  },
  cards: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
  },
  card: {
    background: "#fff",
    borderRadius: "16px",
    padding: "32px",
    cursor: "pointer",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
    border: "1px solid #e2e8f0",
    transition: "transform 0.2s, box-shadow 0.2s",
  },
  cardIcon: {
    fontSize: "32px",
    marginBottom: "16px",
  },
  cardTitle: {
    fontSize: "17px",
    fontWeight: "600",
    color: "#1e293b",
    marginBottom: "8px",
  },
  cardDesc: {
    fontSize: "13px",
    color: "#64748b",
    lineHeight: "1.5",
  },
};
