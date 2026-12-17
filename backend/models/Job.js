const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        company: {
            type: String,
            required: [true, "Company name is required"],
            trim: true
        },
        position: {
            type: String,
            required: [true, "Job position is required"],
            trim: true
        },
        location: {
            type: String,
            trim: true,
            default: "Not specified"
        },
        jobType: {
            type: String,
            enum: ["Full-time", "Part-time", "Internship", "Contract"],
            default: "Full-time"
        },
        status: {
            type: String,
            enum: ["Applied", "Interview", "Offer", "Rejected"],
            default: "Applied"
        },
        appliedDate: {
            type: Date,
            default: Date.now
        },
        jobLink: {
            type: String,
            trim: true,
            default: ""
        },
        notes: {
            type: String,
            trim: true,
            maxlength: 1000,
            default: ""
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);