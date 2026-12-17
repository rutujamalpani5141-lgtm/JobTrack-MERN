const Job = require("../models/Job");

// Get all jobs belonging to logged-in user
const getJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ user: req.user._id })
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: jobs.length,
            jobs
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch applications"
        });
    }
};

// Create job application
const createJob = async (req, res) => {
    try {
        const {
            company,
            position,
            location,
            jobType,
            status,
            appliedDate,
            jobLink,
            notes
        } = req.body;

        if (!company || !position) {
            return res.status(400).json({
                success: false,
                message: "Company and position are required"
            });
        }

        const job = await Job.create({
            user: req.user._id,
            company,
            position,
            location,
            jobType,
            status,
            appliedDate,
            jobLink,
            notes
        });

        res.status(201).json({
            success: true,
            message: "Application added successfully",
            job
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Failed to add application",
            error: error.message
        });
    }
};

// Update job application
const updateJob = async (req, res) => {
    try {
        const job = await Job.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        const allowedFields = [
            "company",
            "position",
            "location",
            "jobType",
            "status",
            "appliedDate",
            "jobLink",
            "notes"
        ];

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                job[field] = req.body[field];
            }
        });

        await job.save();

        res.status(200).json({
            success: true,
            message: "Application updated successfully",
            job
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Failed to update application",
            error: error.message
        });
    }
};

// Delete job application
const deleteJob = async (req, res) => {
    try {
        const job = await Job.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Application deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete application"
        });
    }
};

module.exports = {
    getJobs,
    createJob,
    updateJob,
    deleteJob
};