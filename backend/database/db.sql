-- A TABLE FOR ALL THE USER --
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id VARCHAR(200) NOT NULL UNIQUE,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    profile_image_url TEXT,
    is_email_verified BOOLEAN NOT NULL DEFAULT FALSE,
    auth_provider VARCHAR(20) NOT NULL DEFAULT 'local' CHECK (auth_provider IN ('local', 'google', 'github')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE otp_verifications (
    otp_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    password_hash TEXT NOT NULL,
    profile_image_url TEXT,
    auth_provider VARCHAR(20) NOT NULL DEFAULT 'local' CHECK (auth_provider IN ('local', 'google', 'github')),
    otp_hash TEXT NOT NULL,
    attempts INTEGER NOT NULL DEFAULT 0,
    expires_at TIMESTAMPTZ NOT NULL,
    resend_after TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
-- SERVICE FORM DATA TABLE --
CREATE TABLE service_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    request_number BIGSERIAL UNIQUE,
    client_id UUID NOT NULL REFERENCES users(id),
    title VARCHAR(300) NOT NULL,
    description TEXT,
    budget NUMERIC(12, 2),
    deadline DATE,
    status VARCHAR(30) NOT NULL DEFAULT 'pending' CHECK (
        status IN (
            'pending',
            'reviewing',
            'approved',
            'rejected',
            'assigned',
            'in_progress',
            'completed',
            'cancelled'
        )
    ),
    priority VARCHAR(20) DEFAULT 'medium' CHECK (
        priority IN (
            'low',
            'medium',
            'high',
            'urgent'
        )
    ),
    service_requests_form JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
-- contact us --
CREATE TABLE contact_form_data (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(75) NOT NULL,
    contact_email VARCHAR(255) NOT NULL,
    mobile_no VARCHAR(15),
    contact_reason TEXT NOT NULL,
    contact_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- APPLY FOR JOBS --
CREATE TABLE postedJobs (
    jobid UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    jobTitle VARCHAR(150) NOT NULL,
    jobDescription TEXT NOT NULL,
    requiredSkills TEXT [] NOT NULL,
    hireState VARCHAR(30) NOT NULL DEFAULT 'Actively Hiring' CHECK (
        hireState IN (
            'Actively Hiring',
            'Less Hiring',
            'Only Skills Hiring'
        )
    ),
    jobType VARCHAR(20) NOT NULL CHECK (
        jobType IN (
            'Internship',
            'Full Time',
            'Part Time'
        )
    ),
    workplaceType VARCHAR(20) NOT NULL CHECK (
        workplaceType IN (
            'Remote',
            'Hybrid',
            'On Site'
        )
    ),
    experienceLevel VARCHAR(20) CHECK (
        experienceLevel IN (
            'Fresher',
            'Junior',
            'Mid-Level',
            'Senior'
        )
    ),
    stipendSalary VARCHAR(50),
    location VARCHAR(100),
    vacancies INTEGER DEFAULT 1,
    applicationDeadline DATE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
-- job applications --
CREATE TABLE job_applications (
    applicationID UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    joApplication_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    jobid UUID NOT NULL REFERENCES postedjobs(jobid) ON DELETE CASCADE,
    applicant_firstName VARCHAR(50) NOT NULL,
    applicant_lastName VARCHAR(50) NOT NULL,
    applicant_email VARCHAR(150) NOT NULL,
    applicant_resume TEXT NOT NULL,
    applicant_data JSONB,
    application_status VARCHAR(20) DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- student careers consulting --
CREATE TABLE student_career_consulting (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(100) NOT NULL,
    duration_minutes VARCHAR(100) NOT NULL,
    phone_number VARCHAR(20) NOT NULL,
    price VARCHAR(10) NOT NULL,
    booking_status VARCHAR(20) DEFAULT 'pending' CHECK (
        booking_status IN (
            'pending',
            'confirmed',
            'completed',
            'cancelled'
        )
    ),
    booked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- Admin --
CREATE TABLE admins(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255),
    password TEXT,
    adminName VARCHAR(50)
);
-- team member --
CREATE TABLE employee (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    job_title VARCHAR(100) NOT NULL,
    salary NUMERIC(10, 2),
    image TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

.