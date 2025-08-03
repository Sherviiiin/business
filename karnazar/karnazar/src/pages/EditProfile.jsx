import { useEffect, useState } from "react";

const EditBusinessForm = ({ businessId }) => {
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    // گرفتن اطلاعات اولیه بیزینس
    fetch(`/api/business-core/business?business_id=${businessId}`)
      .then(res => res.json())
      .then(data => setForm(data?.message || {}))
      .catch(() => setForm({}))
      .finally(() => setLoading(false));
  }, [businessId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg(""); setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/business-core/change-business-info", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
        body: JSON.stringify({
          business_id: businessId,
          ...form,
        })
      });
      const data = await res.json();
      if (res.ok && data.result) {
        setMsg("Business info updated successfully!");
      } else {
        setError(data.message || "Update failed.");
      }
    } catch {
      setError("Server error!");
    }
    setLoading(false);
  };

  if (loading) return <div>Loading...</div>;
  if (!form) return <div>Not found</div>;

  return (
    <form onSubmit={handleSubmit}>
      <label>Business Name</label>
      <input name="business_name" value={form.business_name || ""} onChange={handleChange} />

      <label>Address</label>
      <input name="business_address" value={form.business_address || ""} onChange={handleChange} />

      {/* بقیه فیلدها */}

      {error && <div className="text-red-500">{error}</div>}
      {msg && <div className="text-green-600">{msg}</div>}

      <button type="submit" disabled={loading}>
        {loading ? "Saving..." : "Save Changes"}
      </button>
    </form>
  );
};

export default EditBusinessForm;
