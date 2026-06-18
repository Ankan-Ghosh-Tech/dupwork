import db from "../database/connection.js";

// Client service request

export const serviceForm_data = async (req, res) => {
  const submit_serviceData = req.body;
  try {
    const userid = req.user.userId;
    const userData = await db.query(`SELECT id FROM users WHERE user_id = $1`, [
      userid,
    ]);

    // Check duplicate first

    const existing = await db.query(
      `
                SELECT id
                FROM service_requests
                WHERE client_id = $1
                AND title = $2
                AND created_at > NOW() - INTERVAL '1 minute'
            `,
      [userData.rows[0].id, submit_serviceData.projectTitle],
    );

    if (existing.rows.length > 0) {
      return res.status(409).json({
        success: false,
        message: "Duplicate request detected.",
      });
    }

    const serviceForm = await db.query(
      `
                INSERT INTO service_requests (client_id, title, description, budget, deadline, service_requests_form) 
                VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [
        userData.rows[0].id,
        submit_serviceData.projectTitle,
        submit_serviceData.projectDescription,
        submit_serviceData.projectBudget,
        submit_serviceData.projectDuration,
        submit_serviceData,
      ],
    );
    const service_requestsData = serviceForm.rows[0];

    return res.status(201).json({
      success: true,
      message: "service request successfully submitted",
      data: service_requestsData,
    });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// show dashboard service data

export const serviceData_Show_dashboard = async (req, res, next) => {
  const userid = req.user.userId;

  try {
    const userid = req.user.userId;
    const userData = await db.query(`SELECT id FROM users WHERE user_id = $1`, [
      userid,
    ]);

    if (userData.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const user_id = userData.rows[0].id;

    const result = await db.query(
      `
            SELECT 
                u.user_id,
                u.full_name,
                u.email,
                sr.request_number,
                sr.title,
                sr.description,
                sr.deadline,
                sr.budget,
                sr.status,
                sr.service_requests_form
            FROM service_requests sr
            INNER JOIN users u
            ON sr.client_id = u.id
            WHERE u.id = $1
            ORDER BY sr.created_at DESC
        `,
      [user_id],
    );
    return res.status(200).json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Contact form data

export const contactForm = async (req, res) => {
  const { fullName, email, countryCode, phoneNo, reason } = req.body;
  let userPhoneNo = `${countryCode} ${phoneNo}`;
  try {
    const userid = req.user.userId;
    const userData = await db.query(`SELECT id FROM users WHERE user_id = $1`, [
      userid,
    ]);

    if (userData.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    const USERID = userData.rows[0].id;

    if (!fullName || !email || !phoneNo || !reason) {
      return res.status(400).json({
        success: false,
        message: "All required fields must be provided",
      });
    }

    const contactForm = await db.query(
      `INSERT INTO contact_form_data
      (full_name, contact_email, mobile_no, contact_reason, contact_user_id) 
      VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [fullName, email, userPhoneNo, reason, USERID],
    );

    return res.status(201).json({
      success: true,
      data: contactForm.rows[0],
    });
  } catch (error) {
    console.error("Contact form error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// get full data for the view all project
export const getSingleProject = async (req, res) => {
  const userid = req.user.userId;
  const { requestNumber } = req.params;

  try {
    const userData = await db.query(`SELECT id FROM users WHERE user_id = $1`, [
      userid,
    ]);

    if (userData.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const user_id = userData.rows[0].id;

    const result = await db.query(
      `
      SELECT 
        u.user_id,
        u.full_name,
        u.email,
        sr.request_number,
        sr.title,
        sr.description,
        sr.deadline,
        sr.budget,
        sr.status,
        sr.service_requests_form
      FROM service_requests sr
      INNER JOIN users u
      ON sr.client_id = u.id
      WHERE u.id = $1
      AND sr.request_number = $2
      `,
      [user_id, requestNumber],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    console.log(error.message);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Carrier page job posts

export const JobPosts = async (req, res) => {
  try {
    const result = await db.query(`SELECT * FROM postedjobs`);
    console.log(result.rows);
    res.status(200).json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    console.log(error.message);
  }
};

// job applications
export const Job_applications = async (req, res) => {
  const submitJob_fromData = req.body;
  const userid = req.user.userId;
  try {
    const userData = await db.query(`SELECT id FROM users WHERE user_id = $1`, [
      userid,
    ]);
    const user_id = userData.rows[0].id;
    const result = await db.query(
      `INSERT INTO job_applications 
      (joApplication_user_id, jobid, applicant_firstName, applicant_lastName, applicant_email, applicant_resume, applicant_data)
      VALUES ($1, $2, $3, $4, $5, $6, $7) 
      RETURNING *`,
      [
        user_id,
        submitJob_fromData.JobPost_id,
        submitJob_fromData.firstName,
        submitJob_fromData.lastName,
        submitJob_fromData.email,
        submitJob_fromData.resume,
        submitJob_fromData,
      ],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }
    return res.status(200).json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// student consulting for Carrier

export const bookCareerConsulting = async (req, res) => {
  const { phoneNo, duration, price, planTitle } = req.body;
  
  const userid = req.user.userId;
  try {
    const userData = await db.query(`SELECT id FROM users WHERE user_id = $1`, [
      userid,
    ]);
    const student_id = userData.rows[0].id;
    const result = await db.query(`
      INSERT INTO student_career_consulting 
      (student_id, title, duration_minutes, phone_number, price)
      VALUES ($1, $2, $3, $4, $5)
    `,
      [student_id, planTitle, duration, phoneNo, price],
    );

    return res.status(201).json({
      success: true,
      booking: result.rows[0],
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Booking failed",
    });
  }
};
