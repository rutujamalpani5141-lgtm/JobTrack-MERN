import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";
import {
    Briefcase,
    Clock,
    CheckCircle,
    XCircle,
    LogOut,
    Pencil,
    Trash2,
    Search
} from "lucide-react";

function Dashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [typeFilter, setTypeFilter] = useState("All");

    const fetchJobs = async () => {
        try {
            const { data } = await API.get("/jobs");
            setJobs(data.jobs);
        } catch (err) {
            setError(err.response?.data?.message || "Unable to load applications");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, []);

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this application?"
        );

        if (!confirmDelete) return;

        try {
            await API.delete(`/jobs/${id}`);
            setJobs((prevJobs) => prevJobs.filter((job) => job._id !== id));
        } catch (err) {
            setError(err.response?.data?.message || "Unable to delete application");
        }
    };

    const filteredJobs = jobs.filter((job) => {
        const searchMatch =
            job.company.toLowerCase().includes(search.toLowerCase()) ||
            job.position.toLowerCase().includes(search.toLowerCase());

        const statusMatch =
            statusFilter === "All" || job.status === statusFilter;

        const typeMatch =
            typeFilter === "All" || job.jobType === typeFilter;

        return searchMatch && statusMatch && typeMatch;
    });

    const stats = [
        { title: "Total Applications", value: jobs.length, icon: Briefcase },
        { title: "Interviews", value: jobs.filter(j => j.status === "Interview").length, icon: Clock },
        { title: "Offers", value: jobs.filter(j => j.status === "Offer").length, icon: CheckCircle },
        { title: "Rejected", value: jobs.filter(j => j.status === "Rejected").length, icon: XCircle }
    ];

    return (
        <div className="dashboard">
            <header className="navbar">
                <h2>JobTrack</h2>

                <div className="nav-right">
                    <span>Welcome, {user?.name}</span>
                    <button className="logout-btn" onClick={handleLogout}>
                        <LogOut size={17} /> Logout
                    </button>
                </div>
            </header>

            <main className="dashboard-content">
                <div className="page-heading">
                    <div>
                        <h1>Dashboard</h1>
                        <p>Track and manage your job applications.</p>
                    </div>

                    <button className="add-btn" onClick={() => navigate("/add-job")}>
                        + Add Application
                    </button>
                </div>

                {error && <p className="error-message">{error}</p>}

                <div className="stats-grid">
                    {stats.map((stat) => {
                        const Icon = stat.icon;

                        return (
                            <div className="stat-card" key={stat.title}>
                                <Icon size={25} />
                                <p>{stat.title}</p>
                                <h2>{stat.value}</h2>
                            </div>
                        );
                    })}
                </div>

                <section className="applications-section">
                    <h2>Recent Applications</h2>

                    <div className="filter-container">
                        <div className="search-box">
                            <Search size={18} />
                            <input
                                type="text"
                                placeholder="Search company or position..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="All">All Statuses</option>
                            <option value="Applied">Applied</option>
                            <option value="Interview">Interview</option>
                            <option value="Offer">Offer</option>
                            <option value="Rejected">Rejected</option>
                        </select>

                        <select
                            value={typeFilter}
                            onChange={(e) => setTypeFilter(e.target.value)}
                        >
                            <option value="All">All Job Types</option>
                            <option value="Full-time">Full-time</option>
                            <option value="Part-time">Part-time</option>
                            <option value="Internship">Internship</option>
                            <option value="Contract">Contract</option>
                        </select>
                    </div>

                    {loading ? (
                        <p>Loading applications...</p>
                    ) : filteredJobs.length === 0 ? (
                        <p>No matching applications found.</p>
                    ) : (
                        <div className="table-wrapper">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Company</th>
                                        <th>Position</th>
                                        <th>Location</th>
                                        <th>Status</th>
                                        <th>Applied Date</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredJobs.map((job) => (
                                        <tr key={job._id}>
                                            <td>{job.company}</td>
                                            <td>{job.position}</td>
                                            <td>{job.location}</td>
                                            <td>
                                                <span className={`status ${job.status.toLowerCase()}`}>
                                                    {job.status}
                                                </span>
                                            </td>
                                            <td>
                                                {new Date(job.appliedDate).toLocaleDateString()}
                                            </td>
                                            <td>
                                                <button
                                                    className="edit-btn"
                                                    onClick={() => navigate(`/edit-job/${job._id}`)}
                                                    title="Edit application"
                                                >
                                                    <Pencil size={16} />
                                                </button>

                                                <button
                                                    className="delete-btn"
                                                    onClick={() => handleDelete(job._id)}
                                                    title="Delete application"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}

export default Dashboard;