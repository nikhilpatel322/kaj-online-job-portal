import { Job } from "../models/job.model.js";

export const postJob = async (req, res) => {
    try {
        const { title, description, requirements, salary, location, jobType, experience, position, companyId } = req.body;
        const userId = req.id;
        
        console.log('===== POST JOB REQUEST =====');
        console.log('Request Body:', JSON.stringify(req.body, null, 2));
        console.log('User ID:', userId);
        console.log('===========================');

        // More detailed validation with specific error messages
        const missingFields = [];
        
        if (!title || title.trim() === '') missingFields.push('title');
        if (!description || description.trim() === '') missingFields.push('description');
        if (!requirements || requirements.trim() === '') missingFields.push('requirements');
        if (!salary || salary.toString().trim() === '') missingFields.push('salary');
        if (!location || location.trim() === '') missingFields.push('location');
        if (!jobType || jobType.trim() === '') missingFields.push('jobType');
        if (experience === undefined || experience === '' || experience === null) missingFields.push('experience');
        if (position === undefined || position === '' || position === null) missingFields.push('position');
        if (!companyId || companyId.trim() === '') missingFields.push('companyId');
        
        if (missingFields.length > 0) {
            console.log('Missing fields:', missingFields);
            return res.status(400).json({
                message: `Missing required fields: ${missingFields.join(', ')}`,
                success: false,
                missingFields
            });
        }
        
        // Validate numeric fields
        const experienceNum = Number(experience);
        const positionNum = Number(position);
        // Extract numeric part from salary (e.g., "45 LPA" -> 45)
        const salaryNumeric = Number(salary.toString().match(/\d+/)?.[0]);
        
        if (isNaN(experienceNum)) {
            console.log('Invalid experience value:', experience);
            return res.status(400).json({
                message: "Experience must be a valid number",
                success: false
            });
        }
        if (isNaN(positionNum)) {
            console.log('Invalid position value:', position);
            return res.status(400).json({
                message: "Position must be a valid number",
                success: false
            });
        }
        if (isNaN(salaryNumeric)) {
            console.log('Invalid salary value:', salary);
            return res.status(400).json({
                message: "Salary must contain a valid number",
                success: false
            });
        }
        
        if (!userId) {
            console.log('User ID missing - authentication issue');
            return res.status(401).json({
                message: "User not authenticated",
                success: false
            });
        }
        
        const job = await Job.create({
            title,
            description,
            requirements: requirements.split(",").map(req => req.trim()),
            salary: salaryNumeric,
            location,
            jobType,
            experienceLevel: experienceNum,
            position: positionNum,
            company: companyId,
            created_by: userId
        });
        console.log('✓ Job created successfully:', job._id);
        return res.status(201).json({
            message: "New job created successfully.",
            job,
            success: true
        });
    } catch (error) {
        console.error('✗ Post job error:', error.message);
        console.error('Stack:', error.stack);
        return res.status(500).json({
            message: "Server error during job creation: " + error.message,
            success: false
        });
    }
};

export const getAllJobs = async (req, res) => {
    try {
        const keyword = req.query.keyword || "";
        const query = {
            $or: [
                { title: { $regex: keyword, $options: "i" } },
                { description: { $regex: keyword, $options: "i" } },
            ]
        };
        const jobs = await Job.find(query).populate({
            path: "company"
        }).sort({ createdAt: -1 });
        return res.status(200).json({
            jobs,
            success: true
        });
    } catch (error) {
        console.error('Get all jobs error:', error);
        return res.status(500).json({
            message: "Server error",
            success: false
        });
    }
};

export const getJobById = async (req, res) => {
    try {
        const jobId = req.params.id;
        const job = await Job.findById(jobId).populate({
            path: "applications"
        });
        if (!job) {
            return res.status(404).json({
                message: "Job not found.",
                success: false
            });
        }
        return res.status(200).json({
            job,
            success: true
        });
    } catch (error) {
        console.error('Get job by ID error:', error);
        return res.status(500).json({
            message: "Server error",
            success: false
        });
    }
};

export const getAdminJobs = async (req, res) => {
    try {
        const adminId = req.id;
        const jobs = await Job.find({ created_by: adminId }).populate({
            path: 'company',
        }).sort({ createdAt: -1 });
        return res.status(200).json({
            jobs,
            success: true
        });
    } catch (error) {
        console.error('Get admin jobs error:', error);
        return res.status(500).json({
            message: "Server error",
            success: false
        });
    }
};