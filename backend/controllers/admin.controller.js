import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

let password = "databyDupwork@2026adminpage";

import db from "../database/connection.js";

export const loginAdmin = async (req, res) => {
  try {
    const adminForm_data = req.body;

    const admin = await db.query("SELECT * FROM admins WHERE email = $1 ", [
      adminForm_data.adminEmail,
    ]);

    if (admin.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    const user = admin.rows[0];

    const match = await bcrypt.compare(
      adminForm_data.adminPassword,
      user.password,
    );

    if (!match) {
      return res.status(400).json({
        success: false,
        message: "Invalid password",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "5h",
      },
    );

    res.cookie("adminToken", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 5 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "Login Successful",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const checkAuth = async (req, res) => {
  return res.status(200).json({
    success: true,
    admin: req.admin,
  });
};

export const logoutAdmin = async (req, res) => {
  res.clearCookie("adminToken");

  return res.status(200).json({
    success: true,
    message: "Logged Out",
  });
};

export const dashboardData = async (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Dashboard Data",
  });
};

// Admin dashboard get routes

export const getProjectRequest = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT
        u.id AS client_id,
        u.user_id,
        u.full_name,
        u.email,
        u.profile_image_url,
        u.is_email_verified,
        u.auth_provider,
        sr.id,
        sr.request_number,
        sr.title,
        sr.description,
        sr.budget,
        sr.deadline,
        sr.status,
        sr.priority,
        sr.service_requests_form,
        sr.created_at
      FROM service_requests sr
      INNER JOIN users u
      ON sr.client_id = u.id
      ORDER BY sr.created_at DESC`,
    );
    const requests = result.rows;
    if (requests.length === 0) {
      return res.status(200).json({
        success: true,
        data: [],
      });
    }

    return res.status(200).json({
      success: true,
      data: requests,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// employee get data

export const getTeam_member = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT * FROM employee ORDER BY created_at DESC`,
    );
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "no member is available! Add New members",
      });
    }
    return res.status(200).json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    console.error("Get Team Members Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// add employee

export const addEmployee = async (req, res) => {
  try {
    const { fullName, email, jobTitle, empSalary } = req.body;

    const existingEmployee = await db.query(
      "SELECT id FROM employee WHERE email = $1",
      [email],
    );

    if (existingEmployee.rows.length > 0) {
      return res.status(409).json({
        success: false,
        problem: "Employee already exists",
      });
    }

    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

    const newEmployee = await db.query(
      `
      INSERT INTO employee (
        full_name,
        email,
        job_title,
        salary,
        image
      )
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
      `,
      [fullName, email, jobTitle, empSalary, imageUrl],
    );

    return res.status(201).json({
      success: true,
      data: newEmployee.rows[0],
      problem: "",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      problem: error.message,
    });
  }
};

// fired employee

export const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedEmployee = await db.query(
      "DELETE FROM employee WHERE id = $1 RETURNING *",
      [id],
    );

    if (deletedEmployee.rows.length === 0) {
      return res.status(404).json({
        success: false,
        problem: "Employee not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: deletedEmployee.rows[0],
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      problem: error.message,
    });
  }
};

// get. all the job post

export const getJob_post = async (req, res) => {
  try {
    const result = await db.query(
      "SELECT * FROM postedjobs ORDER BY created_at DESC",
    );

    const data = result.rows;

    if (data.length === 0) {
      return res.status(404).json({
        success: false,
        problem: "No recent job posts",
      });
    }

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.log(error.message);

    return res.status(500).json({
      success: false,
      problem: error.message,
    });
  }
};

// add job post
export const addNewJob = async (req, res) => {
  const payload = req.body;
  try {
    const jobExist = await db.query(
      "SELECT * FROM postedjobs WHERE jobtitle = $1",
      [payload.jobTitle],
    );
    if (jobExist.rows.length > 0) {
      return res.status(500).json({
        success: false,
        error: "job already exist",
      });
    }
    const insertJobPost = await db.query(
      `INSERT INTO postedjobs (jobTitle, jobDescription, requiredSkills, hireState, jobType, workplaceType, experienceLevel, stipendSalary, location, vacancies, applicationDeadline)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING *`,
      [
        payload.jobTitle,
        payload.jobDescription,
        payload.requiredSkills,
        payload.hireState,
        payload.jobType,
        payload.workplaceType,
        payload.experienceLevel,
        payload.stipendSalary,
        payload.location,
        payload.vacancies,
        payload.applicationDeadline,
      ],
    );
    const data = insertJobPost.rows[0];

    if (!data) {
      return res.status(500).json({
        success: false,
        message: "Failed to create job",
      });
    }

    return res.status(201).json({
      success: true,
      data,
    });
  } catch (error) {
    console.log(error.message);
    return res.status(404).json({
      success: false,
      problem: error.message,
    });
  }
};

// Delete job posts

export const deleteJobPost = async (req, res) => {
  try {
    const { jobid } = req.params;

    const result = await db.query(
      `
        DELETE FROM postedJobs
        WHERE jobid = $1
        RETURNING *
      `,
      [jobid],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Job deleted successfully",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// job service request approved

export const approveProjectRequest = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query(
      `
      UPDATE service_requests
      SET status = 'approved'
      WHERE id = $1
      `,
      [id],
    );

    return res.status(200).json({
      success: true,
      message: "Request approved",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// reject

export const rejectProjectRequest = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query(
      `
      DELETE FROM service_requests
      WHERE id = $1
      `,
      [id],
    );

    return res.status(200).json({
      success: true,
      message: "Request rejected and deleted",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// career consulting request

export const getCareerConsultingBookings = async (req, res) => {
  try {
    const result = await db.query(`
            SELECT
                scc.id,
                scc.title,
                scc.duration_minutes,
                scc.phone_number,
                scc.price,
                scc.booking_status,
                scc.booked_at,

                u.full_name,
                u.email,
                u.profile_image_url,
                u.user_id

            FROM student_career_consulting scc
            JOIN users u
                ON scc.student_id = u.id

            ORDER BY
                CASE
                    WHEN scc.booking_status = 'pending' THEN 1
                    WHEN scc.booking_status = 'confirmed' THEN 2
                    WHEN scc.booking_status = 'completed' THEN 3
                    WHEN scc.booking_status = 'cancelled' THEN 4
                END,
                scc.booked_at DESC
        `);

    return res.status(200).json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch bookings",
    });
  }
};

// Carrier consulting status

export const updateCareerConsultingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["confirmed", "cancelled"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
      });
    }

    const result = await db.query(
      `
            UPDATE student_career_consulting
            SET booking_status = $1
            WHERE id = $2
            RETURNING *
            `,
      [status, id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    return res.status(200).json({
      success: true,
      message:
        status === "confirmed"
          ? "Booking approved successfully"
          : "Booking rejected successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// admin dashboard

export const getAdminDashboard = async (req, res) => {
  try {
    const [
      totalUsers,
      totalEmployees,
      totalServiceRequests,
      totalJobs,
      totalConsultations,
      pendingRequests,
      pendingApplications,
      pendingConsultations,
      revenue,
      recentActivities,
      latestConsultations,
      latestApplications,
    ] = await Promise.all([
      db.query(`
                SELECT COUNT(*) AS count
                FROM users
            `),

      db.query(`
                SELECT COUNT(*) AS count
                FROM employee
            `),

      db.query(`
                SELECT COUNT(*) AS count
                FROM service_requests
            `),

      db.query(`
                SELECT COUNT(*) AS count
                FROM postedjobs
            `),

      db.query(`
                SELECT COUNT(*) AS count
                FROM student_career_consulting
            `),

      db.query(`
                SELECT COUNT(*) AS count
                FROM service_requests
                WHERE status='pending'
            `),

      db.query(`
                SELECT COUNT(*) AS count
                FROM job_applications
                WHERE application_status='Pending'
            `),

      db.query(`
                SELECT COUNT(*) AS count
                FROM student_career_consulting
                WHERE booking_status='pending'
            `),

      db.query(`
                SELECT
                    COALESCE(SUM(price::numeric),0) AS revenue
                FROM student_career_consulting
                WHERE booking_status='confirmed'
            `),

      db.query(`
                SELECT
                    title,
                    status,
                    created_at
                FROM service_requests
                ORDER BY created_at DESC
                LIMIT 5
            `),

      db.query(`
                SELECT
                    title,
                    booking_status,
                    booked_at
                FROM student_career_consulting
                ORDER BY booked_at DESC
                LIMIT 5
            `),

      db.query(`
                SELECT
                    applicant_firstname,
                    applicant_lastname,
                    application_status,
                    created_at
                FROM job_applications
                ORDER BY created_at DESC
                LIMIT 5
            `),
    ]);

    return res.status(200).json({
      success: true,

      stats: {
        totalUsers: Number(totalUsers.rows[0].count),

        totalEmployees: Number(totalEmployees.rows[0].count),

        totalServiceRequests: Number(totalServiceRequests.rows[0].count),

        totalJobs: Number(totalJobs.rows[0].count),

        totalConsultations: Number(totalConsultations.rows[0].count),

        pendingRequests: Number(pendingRequests.rows[0].count),

        pendingApplications: Number(pendingApplications.rows[0].count),

        pendingConsultations: Number(pendingConsultations.rows[0].count),

        revenue: Number(revenue.rows[0].revenue),
      },

      recentActivities: recentActivities.rows,

      latestConsultations: latestConsultations.rows,

      latestApplications: latestApplications.rows,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to load dashboard",
    });
  }
};