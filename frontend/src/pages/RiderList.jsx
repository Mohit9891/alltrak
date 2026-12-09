import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

const initialFilters = {
  name: "",
  state: "",
  zone: "",
  supervisor: "",
  rider_type: "",
  status: "Active",
};

export default function RiderList() {
  const [riders, setRiders] = useState([]);
  const [allRiders, setAllRiders] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchRiders = (params = initialFilters) => {
    setLoading(true);
    API.get("/riders/list", { params })
      .then((res) => setRiders(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    API.get("/riders/list", { params: { status: "" } })
      .then((res) => setAllRiders(res.data))
      .catch((err) => console.error(err));

    API.get("/riders/list", { params: initialFilters })
      .then((res) => setRiders(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = () => fetchRiders(filters);

  const handleClear = () => {
    setFilters(initialFilters);
    fetchRiders(initialFilters);
  };
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this rider?")) return;
    try {
      await API.delete(`/riders/${id}`);
      fetchRiders(filters);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.logo}>A</div>
        <h1 style={styles.brand}>AllTrak Admin</h1>
        <button style={styles.backBtn} onClick={() => navigate("/dashboard")}>
          ← Back
        </button>
      </div>

      <div style={styles.body}>
        <div style={styles.card}>
          <div style={styles.topRow}>
            <div>
              <h2 style={styles.title}>Rider List</h2>
              <p style={styles.count}>Total Riders Count: {allRiders.length}</p>
            </div>
            <button
              style={styles.addBtn}
              onClick={() => navigate("/riders/add")}
            >
              + Add Rider
            </button>
          </div>

          {/* Filter Bar */}
          <div style={styles.filterBar}>
            <div style={styles.filterField}>
              <label style={styles.filterLabel}>Rider Name</label>
              <input
                name="name"
                value={filters.name}
                onChange={handleChange}
                style={styles.filterInput}
                placeholder="Search name..."
                list="riders-list"
                autoComplete="off"
              />
              <datalist id="riders-list">
                {allRiders.map((r) => (
                  <option key={r.id} value={`${r.first_name} ${r.last_name}`} />
                ))}
              </datalist>
            </div>
            <div style={styles.filterField}>
              <label style={styles.filterLabel}>State</label>
              <select
                name="state"
                value={filters.state}
                onChange={handleChange}
                style={styles.filterInput}
              >
                <option value="">All</option>
                <option value="Delhi">Delhi</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Bangalore">Bangalore</option>
              </select>
            </div>
            <div style={styles.filterField}>
              <label style={styles.filterLabel}>Zone</label>
              <select
                name="zone"
                value={filters.zone}
                onChange={handleChange}
                style={styles.filterInput}
              >
                <option value="">All</option>
                <option value="Delhi">Delhi</option>
                <option value="North">North</option>
                <option value="South">South</option>
              </select>
            </div>
            <div style={styles.filterField}>
              <label style={styles.filterLabel}>Supervisor</label>
              <select
                name="supervisor"
                value={filters.supervisor}
                onChange={handleChange}
                style={styles.filterInput}
              >
                <option value="">All</option>
                <option value="Prashant Kumar">Prashant Kumar</option>
                <option value="Collection A">Collection A</option>
                <option value="Credent User">Credent User</option>
              </select>
            </div>
            <div style={styles.filterField}>
              <label style={styles.filterLabel}>Rider Type</label>
              <select
                name="rider_type"
                value={filters.rider_type}
                onChange={handleChange}
                style={styles.filterInput}
              >
                <option value="">All</option>
                <option value="Phlebotomist">Phlebotomist</option>
                <option value="Driver">Driver</option>
                <option value="Supervisor">Supervisor</option>
              </select>
            </div>
            <div style={styles.filterField}>
              <label style={styles.filterLabel}>Status</label>
              <select
                name="status"
                value={filters.status}
                onChange={handleChange}
                style={styles.filterInput}
              >
                <option value="">All</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
            <div style={styles.filterActions}>
              <button style={styles.submitBtn} onClick={handleSubmit}>
                Submit
              </button>
              <button style={styles.clearBtn} onClick={handleClear}>
                Clear
              </button>
            </div>
          </div>

          {/* Table */}
          {loading ? (
            <p style={styles.loading}>Loading...</p>
          ) : riders.length === 0 ? (
            <p style={styles.empty}>No riders found.</p>
          ) : (
            <div style={styles.tableWrapper}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    {[
                      "Name",
                      "Employee Code",
                      "State",
                      "Zone",
                      "Mobile",
                      "Supervisor",
                      "Company",
                      "Vendor",
                      "Rider Type",
                      "Status",
                      "Action",
                    ].map((h) => (
                      <th key={h} style={styles.th}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {riders.map((r) => (
                    <tr key={r.id} style={styles.tr}>
                      <td style={styles.td}>
                        {r.first_name} {r.last_name}
                      </td>
                      <td style={styles.td}>{r.employee_code || "—"}</td>
                      <td style={styles.td}>{r.state}</td>
                      <td style={styles.td}>{r.zone}</td>
                      <td style={styles.td}>{r.contact_number}</td>
                      <td style={styles.td}>{r.supervisor}</td>
                      <td style={styles.td}>{r.company_name || "—"}</td>
                      <td style={styles.td}>{r.employee_type}</td>
                      <td style={styles.td}>{r.rider_type}</td>
                      <td style={styles.td}>
                        <span
                          style={{
                            ...styles.badge,
                            background:
                              r.status === "Active" ? "#dcfce7" : "#fee2e2",
                            color:
                              r.status === "Active" ? "#16a34a" : "#dc2626",
                          }}
                        >
                          {r.status}
                        </span>
                      </td>
                      <td style={styles.td}>
                        <button
                          style={styles.editBtn}
                          onClick={() => navigate(`/riders/edit/${r.id}`)}
                        >
                          ✏️
                        </button>
                        <button
                          style={styles.deleteBtn}
                          onClick={() => handleDelete(r.id)}
                        >
                          🗑️
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: "100vh", background: "#f8fafc" },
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
  brand: { fontSize: "18px", fontWeight: "600", color: "#1e293b", flex: 1 },
  backBtn: {
    padding: "7px 16px",
    borderRadius: "8px",
    border: "1px solid #e2e8f0",
    background: "#fff",
    cursor: "pointer",
    fontSize: "13px",
  },
  body: { maxWidth: "1300px", margin: "32px auto", padding: "0 24px" },
  card: {
    background: "#fff",
    borderRadius: "16px",
    padding: "24px 28px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
    border: "1px solid #e2e8f0",
  },
  topRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "20px",
  },
  title: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#1e293b",
    marginBottom: "4px",
  },
  count: { fontSize: "13px", color: "#64748b" },
  addBtn: {
    padding: "9px 18px",
    borderRadius: "8px",
    border: "none",
    background: "#0ea5e9",
    color: "#fff",
    fontSize: "13px",
    fontWeight: "500",
    cursor: "pointer",
  },
  filterBar: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
    alignItems: "flex-end",
    padding: "16px",
    background: "#f8fafc",
    borderRadius: "10px",
    marginBottom: "20px",
    border: "1px solid #e2e8f0",
  },
  filterField: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    minWidth: "130px",
  },
  deleteBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
    marginLeft: "8px",
  },
  filterLabel: {
    fontSize: "11px",
    fontWeight: "500",
    color: "#64748b",
    textTransform: "uppercase",
    letterSpacing: "0.04em",
  },
  filterInput: {
    padding: "7px 10px",
    borderRadius: "7px",
    border: "1px solid #e2e8f0",
    fontSize: "13px",
    background: "#fff",
    outline: "none",
  },
  filterActions: { display: "flex", gap: "8px", alignItems: "flex-end" },
  submitBtn: {
    padding: "8px 20px",
    borderRadius: "7px",
    border: "none",
    background: "#6366f1",
    color: "#fff",
    fontSize: "13px",
    fontWeight: "500",
    cursor: "pointer",
  },
  clearBtn: {
    padding: "8px 20px",
    borderRadius: "7px",
    border: "none",
    background: "#ef4444",
    color: "#fff",
    fontSize: "13px",
    fontWeight: "500",
    cursor: "pointer",
  },
  loading: { textAlign: "center", color: "#94a3b8", padding: "40px" },
  empty: { textAlign: "center", color: "#94a3b8", padding: "40px" },
  tableWrapper: { overflowX: "auto" },
  table: { width: "100%", borderCollapse: "collapse" },
  th: {
    textAlign: "left",
    padding: "10px 14px",
    fontSize: "12px",
    fontWeight: "600",
    color: "#64748b",
    textTransform: "uppercase",
    borderBottom: "1px solid #f1f5f9",
    whiteSpace: "nowrap",
  },
  tr: { borderBottom: "1px solid #f8fafc" },
  td: {
    padding: "12px 14px",
    fontSize: "13px",
    color: "#334155",
    whiteSpace: "nowrap",
  },
  badge: {
    padding: "3px 10px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "500",
  },
  editBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
  },
};
