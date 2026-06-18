import { useEffect, useState } from "react";
import { Clock3, CheckCircle2, ArrowRight } from "lucide-react";
import axiosInstance from "../../api/axios";
import { useNavigate } from "react-router-dom";

export default function Pricing() {
  useEffect(() => {
    document.title = "Pricing";
  }, []);

  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [phoneNo, setPhoneNo] = useState("");
  const [loading, setLoading] = useState(false);

  const plans = [
    {
      id: 1,
      duration: "15 Minutes",
      price: "₹199",
      title: "Quick Career Guidance",
      description:
        "Perfect for students who need fast clarity about career direction, skills, and next steps.",
      features: [
        "1-on-1 Consultation",
        "Career Path Guidance",
        "Skill Suggestions",
        "Live Q&A Session",
      ],
    },
    {
      id: 2,
      duration: "30 Minutes",
      price: "₹299",
      title: "Career Strategy Session",
      description:
        "Detailed consultation session with roadmap planning, industry guidance, and career analysis.",
      features: [
        "Everything in 15 Min Plan",
        "Industry Insights",
        "Roadmap Planning",
        "Resume Tips",
      ],
      popular: true,
    },
    {
      id: 3,
      duration: "45 Minutes",
      price: "₹350",
      title: "Advanced Career Mentorship",
      description:
        "Deep mentorship session for students and professionals planning long-term career growth.",
      features: [
        "Everything in 30 Min Plan",
        "Personalized Growth Plan",
        "Tech/Non-Tech Guidance",
        "Learning Resource Suggestions",
      ],
    },
  ];

  const handleBooking = async () => {
    try {
      if (!phoneNo.trim()) {
        alert("Please enter your phone number");
        return;
      }

      setLoading(true);

      const result = await axiosInstance.post("/career-consulting/book", {
        phoneNo,
        duration: selectedPlan.duration,
        price: selectedPlan.price,
        planTitle: selectedPlan.title,
      });

      if (result.data.success) {
        navigate("/pricing")
      }

      setSelectedPlan(null);
      setPhoneNo("");
    } catch (error) {
      console.error(error);
      alert("Failed to book consultation");
    } finally {
      setLoading(false);
    }

  };

  return (<div className="w-full min-h-screen bg-white text-black">
    {/* HERO SECTION */}
    <section className="relative overflow-hidden bg-[#fafafa] min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto w-full px-6 lg:px-12 py-20">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div>
            <h1 className="text-6xl lg:text-7xl font-black leading-[1.05]">
              Unlock D
              <span className="text-[#E9C44C]">oo</span>
              rs to New
              <br />
              Opportunities
            </h1>

            <p className="mt-8 text-gray-500 text-lg max-w-lg leading-relaxed">
              Discover countless opportunities and connect with top
              employers. Start your journey toward a fulfilling career
              today.
            </p>

            <a href="#price-consulting">
              <button className="group mt-8 flex items-center gap-3 bg-[#E9C44C] hover:bg-[#ddb62e] transition-all px-7 py-4 rounded-full font-semibold">
                Explore all Jobs

                <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center">
                  <ArrowRight size={16} />
                </div>
              </button>
            </a>
          </div>

          <div className="relative h-[700px]">
            <div className="absolute top-20 left-16 w-56 h-72 rounded-[80px] overflow-hidden bg-slate-200 shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute top-24 right-0 w-52 h-80 rounded-[80px] overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-56 h-80 rounded-[90px] overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>

    {/* PRICING */}
    <section className="py-28 px-6 lg:px-20 bg-gray-800 text-white" id="price-consulting">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <h2 className="text-5xl font-black">
            Consultation
            <span className="text-violet-600"> Plans</span>
          </h2>

          <p className="text-gray-400 mt-5 text-lg">
            Choose the session that best fits your career needs.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-[35px] p-8 border transition-all hover:-translate-y-2 bg-gray-900
            ${plan.popular
                  ? "border-indigo-600"
                  : "border-gray-700"
                }`}
            >
              {plan.popular && (
                <div className="absolute top-5 right-5 px-4 py-2 rounded-full bg-indigo-600 text-sm font-semibold">
                  Most Popular
                </div>
              )}

              <div className="w-16 h-16 rounded-3xl bg-indigo-100 flex items-center justify-center text-indigo-600 mb-8">
                <Clock3 size={30} />
              </div>

              <h3 className="text-3xl font-black">
                {plan.duration}
              </h3>

              <div className="mt-5">
                <span className="text-6xl font-black">
                  {plan.price}
                </span>
              </div>

              <p className="mt-6 text-gray-300">
                {plan.description}
              </p>

              <div className="mt-8 space-y-4">
                {plan.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2
                      size={20}
                      className="text-green-500"
                    />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setSelectedPlan(plan)}
                className={`w-full mt-10 py-4 rounded-2xl font-bold transition-all
              ${plan.popular
                    ? "bg-indigo-600 hover:bg-indigo-700"
                    : "bg-white text-black hover:bg-indigo-600 hover:text-white"
                  }`}
              >
                Book Now
              </button>
            </div>
          ))}

        </div>
      </div>
    </section>

    {/* MODAL */}
    {selectedPlan && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">

        <div className="w-full max-w-md bg-white rounded-3xl p-8">

          <h2 className="text-3xl font-bold text-black">
            Book Consultation
          </h2>

          <div className="mt-5 p-4 rounded-xl bg-gray-100">
            <h3 className="font-semibold text-black">
              {selectedPlan.title}
            </h3>

            <p className="text-gray-500">
              {selectedPlan.duration}
            </p>

            <p className="text-indigo-600 font-bold text-xl mt-2">
              {selectedPlan.price}
            </p>
          </div>

          <div className="mt-6">
            <label className="block mb-2 font-medium text-black">
              Phone Number
            </label>

            <input
              type="tel"
              value={phoneNo}
              maxLength={10}
              onChange={(e) => setPhoneNo(e.target.value)}
              placeholder="Enter phone number"
              className="w-full border rounded-xl px-4 py-3 text-black"
            />
          </div>

          <div className="flex gap-3 mt-8">

            <button
              onClick={() => {
                setSelectedPlan(null);
                setPhoneNo("");
              }}
              className="flex-1 border rounded-xl py-3"
            >
              Cancel
            </button>

            <button
              onClick={handleBooking}
              disabled={loading}
              className="flex-1 bg-indigo-600 text-white rounded-xl py-3"
            >
              {loading ? "Booking..." : "Confirm"}
            </button>

          </div>
        </div>

      </div>
    )}

  </div>
  );
}
