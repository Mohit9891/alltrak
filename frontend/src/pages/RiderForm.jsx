import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/axios";

const initialState = {
  rider_type: "",
  employee_code: "",
  first_name: "",
  last_name: "",
  contact_number: "",
  email: "",
  state: "",
  city: "",
  zone: "",
  home_address: "",
  locality: "",
  pincode: "",
  landmark: "",
  work_start_time: "06:00",
  work_end_time: "15:30",
  supervisor: "",
  experience: "",
  status: "Active",
  employee_type: "Company",
  is_night_rider: false,
  is_dummy: false,
  company_id: "",
};

export default function RiderForm() {
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    if (isEdit) {
      API.get(`/riders/${id}`)
        .then((res) => setForm(res.data))
        .catch(() => setError("Failed to load rider data"));
    }
  }, [id]);

  useEffect(() => {
    API.get("/companies/list")
      .then((res) => setCompanies(res.data))
      .catch((err) => console.error(err));

    if (isEdit) {
      API.get(`/riders/${id}`)
        .then((res) => setForm(res.data))
        .catch(() => setError("Failed to load rider data"));
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");
    try {
      if (isEdit) {
        await API.put(`/riders/${id}`, form);
        setMessage("Rider updated successfully!");
      } else {
        await API.post("/riders/add", form);
        setMessage("Rider added successfully!");
        setForm(initialState);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.logo}>A</div>
        <h1 style={styles.brand}>AllTrak Admin</h1>
        <button style={styles.backBtn} onClick={() => navigate("/riders/list")}>
          ← Back
        </button>
      </div>

      <div style={styles.body}>
        <div style={styles.formCard}>
          <h2 style={styles.formTitle}>
            {isEdit ? "Edit Rider" : "Rider On-Boarding Form"}
          </h2>

          <form onSubmit={handleSubmit}>
            {/* Personal Information */}
            <div style={styles.section}>
              <h3 style={styles.sectionTitle}>Personal Information</h3>
              <div style={styles.grid3}>
                <div style={styles.field}>
                  <label style={styles.label}>Rider Type *</label>
                  <select
                    name="rider_type"
                    value={form.rider_type}
                    onChange={handleChange}
                    style={styles.input}
                    required
                  >
                    <option value="">Select</option>
                    <option value="Phlebotomist">Phlebotomist</option>
                    <option value="Driver">Driver</option>
                    <option value="Supervisor">Supervisor</option>
                  </select>
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Employee Code</label>
                  <input
                    name="employee_code"
                    value={form.employee_code}
                    onChange={handleChange}
                    style={styles.input}
                  />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Company</label>
                  <select
                    name="company_id"
                    value={form.company_id || ""}
                    onChange={handleChange}
                    style={styles.input}
                  >
                    <option value="">Select Company</option>
                    {companies.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>First Name *</label>
                  <input
                    name="first_name"
                    value={form.first_name}
                    onChange={handleChange}
                    style={styles.input}
                    required
                  />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Last Name *</label>
                  <input
                    name="last_name"
                    value={form.last_name}
                    onChange={handleChange}
                    style={styles.input}
                    required
                  />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>
                    Contact Number * <span style={styles.hint}>(login id)</span>
                  </label>
                  <input
                    name="contact_number"
                    value={form.contact_number}
                    onChange={handleChange}
                    style={styles.input}
                    required
                  />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Email Id</label>
                  <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    style={styles.input}
                    type="email"
                  />
                </div>
              </div>
            </div>

            {/* Work Start Address */}
            <div style={styles.section}>
              <h3 style={styles.sectionTitle}>
                Work Start Address{" "}
                <span style={styles.hint}>(used to auto assign booking)</span>
              </h3>
              <div style={styles.grid3}>
                <div style={styles.field}>
                  <label style={styles.label}>State *</label>
                  <select
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    style={styles.input}
                    required
                  >
                    <option value="">Select</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Bangalore">Bangalore</option>
                  </select>
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>City *</label>
                  <select
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    style={styles.input}
                    required
                  >
                    <option value="">Select</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Bangalore">Bangalore</option>
                  </select>
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Zone *</label>
                  <select
                    name="zone"
                    value={form.zone}
                    onChange={handleChange}
                    style={styles.input}
                    required
                  >
                    <option value="">Select</option>
                    <option value="Delhi">Delhi</option>
                    <option value="North">North</option>
                    <option value="South">South</option>
                  </select>
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Home Address *</label>
                  <input
                    name="home_address"
                    value={form.home_address}
                    onChange={handleChange}
                    style={styles.input}
                    required
                  />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Locality</label>
                  <input
                    name="locality"
                    value={form.locality}
                    onChange={handleChange}
                    style={styles.input}
                  />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Pin-code *</label>
                  <input
                    name="pincode"
                    value={form.pincode}
                    onChange={handleChange}
                    style={styles.input}
                    required
                  />
                </div>
              </div>
              <div style={styles.grid3}>
                <div style={styles.field}>
                  <label style={styles.label}>Landmark</label>
                  <input
                    name="landmark"
                    value={form.landmark}
                    onChange={handleChange}
                    style={styles.input}
                  />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Work Start Time (24hrs)</label>
                  <input
                    name="work_start_time"
                    value={form.work_start_time}
                    onChange={handleChange}
                    style={styles.input}
                  />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Work End Time (24hrs)</label>
                  <input
                    name="work_end_time"
                    value={form.work_end_time}
                    onChange={handleChange}
                    style={styles.input}
                  />
                </div>
              </div>
            </div>

            {/* Other Information */}
            <div style={styles.section}>
              <h3 style={styles.sectionTitle}>Other Information</h3>
              <div style={styles.grid3}>
                <div style={styles.field}>
                  <label style={styles.label}>Supervisor *</label>
                  <select
                    name="supervisor"
                    value={form.supervisor}
                    onChange={handleChange}
                    style={styles.input}
                    required
                  >
                    <option value="">Select</option>
                    <option value="Prashant Kumar">Prashant Kumar</option>
                    <option value="Collection A">Collection A</option>
                    <option value="Credent User">Credent User</option>
                  </select>
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Experience</label>
                  <input
                    name="experience"
                    value={form.experience}
                    onChange={handleChange}
                    style={styles.input}
                  />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Status</label>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    style={styles.input}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div style={styles.grid3}>
                <div style={styles.field}>
                  <label style={styles.label}>Employee Type</label>
                  <div style={styles.radioGroup}>
                    {["Company", "Client", "Vendor"].map((type) => (
                      <label key={type} style={styles.radioLabel}>
                        <input
                          type="radio"
                          name="employee_type"
                          value={type}
                          checked={form.employee_type === type}
                          onChange={handleChange}
                        />
                        {type}
                      </label>
                    ))}
                  </div>
                </div>
                <div style={styles.field}>
                  <label style={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      name="is_dummy"
                      checked={form.is_dummy}
                      onChange={handleChange}
                    />
                    This is a Dummy Rider
                  </label>
                </div>
              </div>

              <div style={{ marginTop: "16px" }}>
                <label style={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    name="is_night_rider"
                    checked={form.is_night_rider}
                    onChange={handleChange}
                  />
                  <strong>Night Rider</strong>
                </label>
                <p style={styles.hint}>
                  (Night Rider doesn't need to check-in on day change)
                </p>
              </div>
            </div>

            {message && <p style={styles.success}>{message}</p>}
            {error && <p style={styles.error}>{error}</p>}

            <div style={{ textAlign: "right", marginTop: "24px" }}>
              <button type="submit" style={styles.submitBtn} disabled={loading}>
                {loading ? "Saving..." : isEdit ? "Update Rider" : "Submit"}
              </button>
            </div>
          </form>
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
  body: { maxWidth: "1100px", margin: "32px auto", padding: "0 24px" },
  formCard: {
    background: "#fff",
    borderRadius: "16px",
    padding: "32px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
    border: "1px solid #e2e8f0",
  },
  formTitle: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#1e293b",
    marginBottom: "24px",
  },
  section: {
    marginBottom: "32px",
    paddingBottom: "24px",
    borderBottom: "1px solid #f1f5f9",
  },
  sectionTitle: {
    fontSize: "15px",
    fontWeight: "600",
    color: "#1e293b",
    marginBottom: "16px",
  },
  grid3: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "16px",
    marginBottom: "16px",
  },
  field: { display: "flex", flexDirection: "column", gap: "6px" },
  label: { fontSize: "13px", fontWeight: "500", color: "#475569" },
  hint: { color: "#0ea5e9", fontSize: "12px", fontWeight: "400" },
  input: {
    padding: "9px 12px",
    borderRadius: "8px",
    border: "1px solid #e2e8f0",
    fontSize: "14px",
    outline: "none",
    background: "#fff",
  },
  radioGroup: {
    display: "flex",
    gap: "16px",
    alignItems: "center",
    paddingTop: "8px",
  },
  radioLabel: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "14px",
    cursor: "pointer",
  },
  checkboxLabel: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "14px",
    cursor: "pointer",
  },
  success: { color: "#22c55e", fontSize: "14px", fontWeight: "500" },
  error: { color: "#ef4444", fontSize: "14px" },
  submitBtn: {
    padding: "10px 32px",
    borderRadius: "8px",
    border: "none",
    background: "#6366f1",
    color: "#fff",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
  },
};
