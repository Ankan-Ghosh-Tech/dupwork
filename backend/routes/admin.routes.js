import express from "express";
import multer from "multer";
import "dotenv/config";
import * as adminController from "../controllers/admin.controller.js";
import { verifyAdmin } from "../middleware/verifyAdmin.js";

const router = express.Router();

//  to add employee image in the database
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});
const upload = multer({ storage });

router.post("/admin/login", adminController.loginAdmin);
router.post("/admin-logout", adminController.logoutAdmin);

// add employee
router.post(
  "/add/new/employee/track",
  upload.single("empImg"),
  adminController.addEmployee,
);
// fired employee
router.delete("/employee/delete/:id", adminController.deleteEmployee);

// add new job post
router.post("/admin/job-post/create", adminController.addNewJob);
// delete job posts
router.delete("/job-post/delete/:jobid", adminController.deleteJobPost);

router.get("/check-admin/auth", verifyAdmin, adminController.checkAuth);
router.get(
  "/admin-user/dashboard/82an2531fuc8k-an/admin-user",
  verifyAdmin,
  adminController.dashboardData,
);
// Job posts
router.get("/admin/job-post/contain", adminController.getJob_post);

// get all the member
router.get("/all-employee/tem-member", adminController.getTeam_member);
// get all the project request
router.get("/get-all/project-request", adminController.getProjectRequest);

// project status.
router.put(
  "/project-request/approve/:id",
  adminController.approveProjectRequest,
);
router.delete(
  "/project-request/reject/:id",
  adminController.rejectProjectRequest,
);

// Carrier consulting

router.get("/admin/career-consulting", adminController.getCareerConsultingBookings);
router.patch("/admin/career-consulting/:id/status", adminController.updateCareerConsultingStatus);

router.get( "/admin/dashboard", adminController.getAdminDashboard );




export default router;
