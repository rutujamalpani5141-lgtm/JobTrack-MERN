import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import API from "../services/api";

function EditJob() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        company: "",
        position: "",
        location: "",
        jobType: "Full-time",
        status: "Applied",
        appliedDate: "",
        jobLink: "",
        notes: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const { data } = await API.get("/jobs");
                const job = data.jobs.find((item) => item._id === id);

                if (!job) {
                    setError("Application not found");
                    return;
                }

                setFormData({
                    company: job.company || "",
                    position: job.position || "",
                    location: job.location || "",
                    jobType: job.jobType || "Full-time",
                    status: job.status || "Applied",
                    appliedDate: job.appliedDate
                        ? new Date(job.appliedDate).toISOString().split("T")[0]
                        : "",
                    jobLink: job.jobLink || "",
                    notes: job.notes || ""
                });
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load application"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchJob();
    }, [id]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSaving(true);

        try {
            await API.put(`/jobs/${id}`, formData);
            navigate("/dashboard");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update application"
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="form-page"><p>Loading application...</p></div>;
    }

    return (
        <div className="form-page">
            <div className="form-card">
                <Link to="/dashboard" className="back-link">
                    ← Back to Dashboard
                </Link>

                <h1>Edit Job Application</h1>
                <p>Update your job application details.</p>

                {error && <div className="error-message">{error}</div>}

                {!error && (
                    <form onSubmit={handleSubmit}>
                        <label>Company Name *</label>
                        <input name="company" value={formData.company}
                            onChange={handleChange} required />

                        <label>Job Position *</label>
                        <input name="position" value={formData.position}
                            onChange={handleChange} required />

                        <label>Location</label>
                        <input name="location" value={formData.location}
                            onChange={handleChange} />

                        <label>Job Type</label>
                        <select name="jobType" value={formData.jobType}
                            onChange={handleChange}>
                            <option>Full-time</option>
                            <option>Part-time</option>
                            <option>Internship</option>
                            <option>Contract</option>
                        </select>

                        <label>Application Status</label>
                        <select name="status" value={formData.status}
                            onChange={handleChange}>
                            <option>Applied</option>
                            <option>Interview</option>
                            <option>Offer</option>
                            <option>Rejected</option>
                        </select>

                        <label>Applied Date</label>
                        <input type="date" name="appliedDate"
                            value={formData.appliedDate}
                            onChange={handleChange} required />

                        <label>Job Link</label>
                        <input type="url" name="jobLink"
                            value={formData.jobLink}
                            onChange={handleChange} />

                        <label>Notes</label>
                        <textarea name="notes" value={formData.notes}
                            onChange={handleChange} rows="4" />

                        <button type="submit" disabled={saving}>
                            {saving ? "Updating..." : "Update Application"}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}

export default EditJob;