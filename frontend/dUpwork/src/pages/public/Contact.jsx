import { useState } from "react";
import axiosInstance from "../../api/axios";
import { useNavigate } from 'react-router-dom';


const Contact = () => {
  const [ContactFrom_data, setContactFrom_data] = useState({
    fullName: "",
    email: "",
    countryCode: "+91",
    phoneNo: "",
    reason: "",
  })

  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(false);
  const [countryFlag, setCountryFlag] = useState("🇮🇳");
  const navigate = useNavigate();

  const handleChange = async (e) => {
    const { name, value } = e.target;

    // Phone number only digits
    if (name === "phoneNo") {
      const onlyNums = value.replace(/\D/g, "");

      setContactFrom_data((prev) => ({
        ...prev,
        [name]: onlyNums,
      }));

      return;
    }

    // Country code
    if (name === "countryCode") {
      const cleanValue = value.replace(/[^\d+]/g, "");

      setContactFrom_data((prev) => ({
        ...prev,
        [name]: cleanValue,
      }));

      try {
        const code = cleanValue.trim();

        const res = await fetch("https://restcountries.com/v3.1/all?fields=flag,idd");
        const data = await res.json();

        const matchedCountry = data.find((country) => {
          if (!country.idd?.root) return false;

          const root = country.idd.root;
          const suffixes = country.idd.suffixes || [];

          // Combine root + suffix
          const fullCodes = suffixes.map((s) => `${root}${s}`);

          // Match exact code
          return fullCodes.includes(code);
        });

        if (matchedCountry) {
          setCountryFlag(matchedCountry.flag);
        }
      } catch (error) {
        console.log(error);
      }

      return;
    }

    // Other inputs
    setContactFrom_data((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


  const onForm_submit = async (e) => {
    e.preventDefault(); /* stop the submit reload */

    // send form data to backend 
    try {
      setLoading(true);
      const result = await axiosInstance.post("/contact/form", ContactFrom_data);
      
      if (result.data.success) {
        localStorage.setItem(
          "contact_us_fromSubmitted",
          JSON.stringify(result.data.data)
        );
        // reset the form after submit 
        setContactFrom_data({
          fullName: "",
          email: "",
          phoneNo: "",
          countryCode: "",
          reason: "",
        });

        navigate("/user/dashboard");
        return;
      }

      // stop loading
      setLoading(false);

      // start cooldown
      setCooldown(true);

      setTimeout(() => {
        setCooldown(false);
      }, 7000);

    } catch (error) {
      console.log(
        error.response?.data || error.message
      );
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen bg-[#f8fafc] text-black px-6 py-24 pt-50">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-start">

        {/* LEFT SIDE  */}
        <div>
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-gray-500 mb-4">
            Contact Us
          </p>

          <h1 className="text-5xl md:text-5xl font-bold leading-tight mb-6">
            Let’s Build Something Great Together.
          </h1>

          <p className="text-lg text-gray-600 leading-8 mb-10 max-w-xl">
            Need a website, software solution, mobile app, automation, or any
            digital service? Send us your project details and our team will get
            back to you quickly.
          </p>

          {/* CONTACT INFO */}
          <div className="space-y-6">

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-xl font-semibold mb-2">
                Email
              </h3>
              <a href="mailto:ananyo@databydupwork.com" className="text-gray-600">
                ananyo@databydupwork.com
              </a>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-xl font-semibold mb-2">Phone</h3>
              <a href="tel:+918653988535" className="text-gray-600">+91 86539 88535</a>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-xl font-semibold mb-2">Working Hours</h3>
              <p className="text-gray-600">
                Monday - Saturday
                <br />
                9:00 AM - 8:00 PM
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-white rounded-[32px] shadow-xl p-8 md:p-10 border border-gray-100">
          <h3 className="text-center text-2xl pb-9 text-blue-700 font-bold">
            Tell us your problem
          </h3>

          <form className="space-y-6" onSubmit={onForm_submit}>

            {/* NAME */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full rounded-2xl border border-gray-200 px-5 py-4 outline-none focus:border-black transition"
                name="fullName"
                required
                value={ContactFrom_data.fullName}
                onChange={handleChange}
              />
            </div>

            {/* EMAIL */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-2xl border border-gray-200 px-5 py-4 outline-none focus:border-black transition"
                name="email"
                required
                value={ContactFrom_data.email}
                onChange={handleChange}
              />
            </div>

            {/* PHONE */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Phone Number
              </label>

              <div className="flex gap-3">

                {/* COUNTRY CODE */}
                <div className="flex items-center gap-2 rounded-2xl border border-gray-200 px-4 py-4 min-w-[130px]">
                  <span className="text-2xl" >
                    {countryFlag}
                  </span>

                  <input
                    type="text"
                    placeholder="+91"
                    className="w-full outline-none bg-transparent"
                    name="countryCode"
                    required
                    autoComplete="off"
                    value={ContactFrom_data.countryCode}
                    onChange={handleChange}
                  />
                </div>

                {/* MOBILE NUMBER */}
                <input
                  type="tel"
                  placeholder="Enter 10 digit mobile number"
                  className="w-full rounded-2xl border border-gray-200 px-5 py-4 outline-none focus:border-black transition"
                  name="phoneNo"
                  required
                  maxLength={10}
                  value={ContactFrom_data.phoneNo}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* MESSAGE */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Reason
              </label>
              <textarea
                rows="6"
                placeholder="Tell us about your project..."
                className="w-full rounded-2xl border border-gray-200 px-5 py-4 outline-none focus:border-black transition resize-none"
                name="reason"
                required
                value={ContactFrom_data.reason}
                onChange={handleChange}
              />
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading || cooldown}
              className={`
                px-5 py-2 rounded-lg text-white
                ${loading || cooldown
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-black hover:bg-gray-800"
                }
              `}>
              {
                loading
                  ? "Sending..."
                  : cooldown
                    ? "Wait 7s..."
                    : "Submit"
              }
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;