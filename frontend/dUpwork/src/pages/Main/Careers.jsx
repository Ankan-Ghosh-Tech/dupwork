import { useEffect, useState } from "react";
import CareersHero from "../../components/imageSlider/creersHerosection";
import axiosInstance from "../../api/axios";
import JobPosts from "../../components/forms/Jobpost_card";



export default function Careers() {
  useEffect(() => {
    document.title = "Careers";
  }, []);

  const [jobsData, setJobsData] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await axiosInstance.get("/carrier/job/posts");
        localStorage.setItem(
          "Job_Posts",
          JSON.stringify(result.data.data || [])
        );
        const job_posts = JSON.parse(localStorage.getItem("Job_Posts") || []);
        setJobsData(job_posts || []);

      } catch (error) {
        console.log(error.message);
      }
    }
    fetchData();
  }, []);
  

  return (
    <div className="w-full bg-white text-black overflow-hidden">
      {/* Hero section */}

      <CareersHero />


      {/* Job Opening */}
      <section className="py-24 px-6 lg:px-20 bg-white" id="job-openings">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-indigo-600 font-semibold uppercase tracking-wider">
              Opportunities
            </span>

            <h2 className="text-4xl md:text-5xl font-bold mt-4">
              Featured Job Openings
            </h2>

            <p className="text-gray-600 mt-6 max-w-3xl mx-auto text-lg">
              Discover exciting career opportunities across development, data,
              design, marketing, and business operations. Work remotely, collaborate
              with talented professionals, and contribute to impactful projects.
            </p>
          </div>

          <div className="space-y-6">
            {jobsData.map((job) => (
              <JobPosts
                key={job.jobid}
                job={job}
                jobid={job.jobid}
              />
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}