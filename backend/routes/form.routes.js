import express from 'express';
import * as formController from '../controllers/form.controller.js';
import { protect } from '../middleware/authMiddleware.js';




const router = express.Router();

// Service form data..
router.post("/service/client/service-data",protect, formController.serviceForm_data);
// contact form handel
router.post("/contact/form",protect, formController.contactForm);
// Job applications 
router.post("/job/application-form", protect, formController.Job_applications);
// student book consulting
router.post("/career-consulting/book", protect, formController.bookCareerConsulting); 



// Get User Dashboard service request
router.get("/user/dashboard/your-application", protect, formController.serviceData_Show_dashboard);
router.get("/user/dashboard/project/:requestNumber", protect, formController.getSingleProject);

// send the job post data
router.get("/carrier/job/posts", formController.JobPosts)



export default router;