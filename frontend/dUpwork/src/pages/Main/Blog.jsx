import { useEffect } from 'react';
import { Link } from 'react-router-dom';




const featuredPosts = [
  {
    title: "Navigating SaaS waters with intuitive UI and UX",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300",
  },
  {
    title: "Sculpting SaaS success",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=300",
  },
  {
    title: "Transforming SaaS platforms",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=300",
  },
  {
    title: "UI Design Trends Shaping Digital Products in 2026",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600",
    author: "Jessica Lee",
    readTime: "5 min read",
  },
  {
    title: "Designing Intuitive User Interfaces for Better Experiences",
    image:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600",
    author: "David Brown",
    readTime: "4 min read",
  },
  {
    title: "Software Development Lifecycle: From Idea to Deployment",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600",
    author: "Mark Anderson",
    readTime: "8 min read",
  },

];

const recentPosts = [
  {
    title: "Business Analytics: Turning Data Into Strategic Decisions",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600",
    author: "Jennifer Taylor",
    readTime: "5 min read",
  },
  {
    title: "Advanced Data Analysis Techniques for Modern Enterprises",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600",
    author: "Michael Chen",
    readTime: "6 min read",
  },
  {
    title: "Building Scalable Software Solutions for Growing Businesses",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600",
    author: "Ryan A.",
    readTime: "4 min read",
  },
  {
    title: "Debugging Complex Applications: Best Practices for Developers",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600",
    author: "Sophia Wilson",
    readTime: "7 min read",
  },
  {
    title: "Effective Bug Fixing Strategies That Save Development Time",
    image:
      "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=600",
    author: "Daniel Carter",
    readTime: "4 min read",
  },
  {
    title: "Cybersecurity Essentials Every Organization Should Know",
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600",
    author: "Emma Davis",
    readTime: "5 min read",
  },
  {
    title: "Protecting Business Data Against Modern Cyber Threats",
    image:
      "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?w=600",
    author: "Alex Morgan",
    readTime: "6 min read",
  },
  {
    title: "Database Management Fundamentals for High Performance",
    image:
      "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=600",
    author: "Chris Johnson",
    readTime: "5 min read",
  },
  {
    title: "Optimizing SQL Databases for Faster Query Performance",
    image:
      "https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=600",
    author: "Olivia Smith",
    readTime: "7 min read",
  },
  {
    title: "Modern UX Design Principles That Improve User Engagement",
    image:
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=600",
    author: "Jennifer Taylor",
    readTime: "4 min read",
  },
  {
    title: "UI Design Trends Shaping Digital Products in 2026",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600",
    author: "Jessica Lee",
    readTime: "5 min read",
  },
  {
    title: "Designing Intuitive User Interfaces for Better Experiences",
    image:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600",
    author: "David Brown",
    readTime: "4 min read",
  },
  {
    title: "Software Development Lifecycle: From Idea to Deployment",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600",
    author: "Mark Anderson",
    readTime: "8 min read",
  },
  {
    title: "Data-Driven Decision Making with Business Intelligence Tools",
    image:
      "https://images.unsplash.com/photo-1556155092-490a1ba16284?w=600",
    author: "Sarah Miller",
    readTime: "6 min read",
  },
  {
    title: "Securing Cloud Infrastructure with Modern Security Practices",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600",
    author: "Nathan Scott",
    readTime: "7 min read",
  },
];

export default function Blog() {
  useEffect(() => {
    document.title = "all challenges we faced";
  }, []);
  return (
    <div className="min-h-screen">
      <div className="max-w-full mx-auto bg-white p-8 xl:px-20 pt-31">

        {/* Hero Section */}
        <div className="grid lg:grid-cols-[2fr_1fr] gap-8 mb-14">

          {/* Main Featured */}
          <Link to={`/blog/${encodeURIComponent("Data Analytics")}`}>
            <div className="relative rounded-3xl overflow-hidden max-h-full">
              <img
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200"
                alt=""
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

              <div className="absolute bottom-8 left-8 text-white">
                <span className="px-3 py-1 bg-black/50 rounded-full text-xs">
                  Data Analytics
                </span>

                <h1 className="mt-4 text-4xl font-bold max-w-lg leading-tight">
                  Unlocking Business Efficiency with SaaS Solutions
                </h1>
              </div>
            </div>
          </Link>

          {/* Sidebar */}
          <div>
            <h3 className="font-semibold mb-6 text-lg">
              Our featured posts
            </h3>

            <div className="space-y-4">
              {featuredPosts.map((post, index) => (
                <Link to={`/blog/${encodeURIComponent(post.title)}`}>
                  <div
                    key={index}
                    className="flex gap-4 items-center border-b pb-4"
                  >
                    <img
                      src={post.image}
                      alt=""
                      className="w-20 h-20 rounded-xl object-cover"
                    />

                    <h4 className="text-sm font-medium leading-snug">
                      {post.title}
                    </h4>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Posts Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-4xl font-semibold xl:py-8 xl:pt-26">
            Recent Posts
          </h2>
        </div>

        {/* Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recentPosts.map((post, index) => (
            <Link to={`/blog/${encodeURIComponent(post.title)}`}>
              <article
                key={index}
                className="group">
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={post.image}
                    alt=""
                    className="w-full h-60 object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                <h3 className="mt-4 text-xl font-semibold leading-snug">
                  {post.title}
                </h3>

                <p className="mt-3 text-gray-500 text-sm">
                  Explore practical techniques and design insights to create
                  exceptional digital experiences.
                </p>

                <div className="flex items-center gap-2 mt-4 text-xs text-gray-500">
                  <span>{post.author}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
      <div className="lets-get-started mt-30 pb-22 flex justify-center items-center">
        <div className="shadow-lg shadow-gray-500 bg-gray-700 w-7xl h-[400px] flex justify-center items-center flex-col rounded-xl">
          <h4 className="get-started-title text-white text-6xl font-bold">
            Let's Discuss Your Project
          </h4>
          <p className="text-gray-50 w-3xl text-center py-5 text-sm">
            Have a project in mind? Our specialists in software development, data analytics,
            cybersecurity, UI/UX design, and digital transformation are ready to help bring
            your vision to life.
          </p>
          <Link to="/services">
            <button type="button" className="getStart px-6 py-3 bg-black text-white mt-10 rounded">
              Let Discuss
            </button>
          </Link>
        </div>
      </div>
    </div>

  );
}