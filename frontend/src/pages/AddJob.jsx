import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

function AddJob() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        company: "",
        position: "",
        location: "",
        jobType: "Full-time",
        status: "Applied",
        appliedDate: new Date().toISOString().split("T")[0],
        jobLink: "",
        notes: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await API.post("/jobs", formData);
            navigate("/dashboard");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to add application"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="form-page">
            <div className="form-card">
                <Link to="/dashboard" className="back-link">
                    ← Back to Dashboard
                </Link>

                <h1>Add Job Application</h1>
                <p>Keep track of your latest job application.</p>

                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <label>Company Name *</label>
                    <input
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="e.g. TCS"
                        required
                    />

                    <label>Job Position *</label>
                    <input
                        name="position"
                        value={formData.position}
                        onChange={handleChange}
                        placeholder="e.g. Software Developer"
                        required
                    />

                    <label>Location</label>
                    <input
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="e.g. Hyderabad"
                    />

                    <label>Job Type</label>
                    <select
                        name="jobType"
                        value={formData.jobType}
                        onChange={handleChange}
                    >
                        <option>Full-time</option>
                        <option>Part-time</option>
                        <option>Internship</option>
                        <option>Contract</option>
                    </select>

                    <label>Application Status</label>
                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                    >
                        <option>Applied</option>
                        <option>Interview</option>
                        <option>Offer</option>
                        <option>Rejected</option>
                    </select>

                    <label>Applied Date</label>
                    <input
                        type="date"
                        name="appliedDate"
                        value={formData.appliedDate}
                        onChange={handleChange}
                        required
                    />

                    <label>Job Link</label>
                    <input
                        type="url"
                        name="jobLink"
                        value={formData.jobLink}
                        onChange={handleChange}
                        placeholder="https://example.com/job"
                    />

                    <label>Notes</label>
                    <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        placeholder="Add additional notes..."
                        rows="4"
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? "Saving..." : "Save Application"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default AddJob;