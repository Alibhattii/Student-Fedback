import { useState } from "react";
import FeedbackList from "./FeedbackList";

export default function StudentFeedbackPortal() {
  const [feedback, setFeedback] = useState({
    name: "",
    email: "",
    course: "",
    batch: "",
    instructor: "",
    rating: "",
    feedbackText: "",
  });
  const [allFeedback, setAllFeedback] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFeedback((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setAllFeedback((prev) => [...prev, feedback]);
    setSubmitted(true);

    setTimeout(() => setSubmitted(false), 3000);

    setFeedback({
      name: "",
      email: "",
      course: "",
      batch: "",
      instructor: "",
      rating: "",
      feedbackText: "",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-sky-50">
      {/* Header with Centered Branding */}
      <header className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col items-center text-center space-y-2">
            <div className="flex items-center space-x-3">
              <img src="/logo.png" alt="Logo" className="w-10 h-10 rounded" />
              <h1 className="text-2xl font-bold tracking-tight">Frontify Computer IT Center</h1>
            </div>
            <p className="text-blue-100/90 text-sm">Student Feedback Portal</p>
            <div className="bg-white/10 px-4 py-1 rounded-full text-sm font-medium ring-1 ring-white/20">
              Total Feedbacks: {allFeedback.length}
            </div>
          </div>
        </div>
      </header>

      {/* Filter/Sort Control */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-center mb-6">
          <select className="select-base max-w-xs">
            <option>Show All</option>
            <option>Filter by Rating</option>
            <option>Filter by Batch</option>
          </select>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 relative z-10">
        {/* Success Message */}
        {submitted && (
          <div className="bg-green-50 ring-1 ring-green-400/30 text-green-800 p-4 mb-6 rounded-xl shadow-md animate-fadeIn">
            <div className="flex items-center">
              <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <p className="font-semibold">Feedback submitted successfully!</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Card */}
          <div className="card-surface card-hover">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-white">
              <h2 className="text-xl font-bold">Submit Your Feedback</h2>
              <p className="text-blue-100 text-sm">Your opinion matters to us</p>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 gap-6">
                {/* Name */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2" htmlFor="name">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    placeholder="John Doe"
                    required
                    value={feedback.name}
                    onChange={handleChange}
                    className="input-base"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2" htmlFor="email">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    placeholder="john@example.com"
                    required
                    value={feedback.email}
                    onChange={handleChange}
                    className="input-base"
                  />
                </div>

                {/* Batch */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2" htmlFor="batch">
                    Batch <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="batch"
                    id="batch"
                    required
                    value={feedback.batch}
                    onChange={handleChange}
                    className="select-base"
                  >
                    <option value="">Select Batch</option>
                    <option value="2020">2020</option>
                    <option value="2021">2021</option>
                    <option value="2022">2022</option>
                    <option value="2023">2023</option>
                    <option value="2024">2024</option>
                    <option value="2025">2025</option>
                  </select>
                </div>

                {/* Course */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2" htmlFor="course">
                    Select Course <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="course"
                    id="course"
                    required
                    value={feedback.course}
                    onChange={handleChange}
                    className="select-base"
                  >
                    <option value="">Select Course</option>
                    <option value="Web Development">Web Development</option>
                    <option value="Data Structures">Data Structures</option>
                    <option value="Algorithms">Algorithms</option>
                    <option value="Object-Oriented Programming">Object-Oriented Programming</option>
                    <option value="Database Systems">Database Systems</option>
                    <option value="Operating Systems">Operating Systems</option>
                    <option value="Computer Networks">Computer Networks</option>
                    <option value="Software Engineering">Software Engineering</option>
                    <option value="Artificial Intelligence">Artificial Intelligence</option>
                    <option value="Machine Learning">Machine Learning</option>
                    <option value="Data Science">Data Science</option>
                    <option value="Cybersecurity">Cybersecurity</option>
                    <option value="Cloud Computing">Cloud Computing</option>
                    <option value="Mobile App Development">Mobile App Development</option>
                    <option value="DevOps Fundamentals">DevOps Fundamentals</option>
                    <option value="UI/UX Design Fundamentals">UI/UX Design Fundamentals</option>
                  </select>
                </div>

                {/* Instructor */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2" htmlFor="instructor">
                    Instructor Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="instructor"
                    id="instructor"
                    placeholder="Dr. Jane Smith"
                    required
                    value={feedback.instructor}
                    onChange={handleChange}
                    className="input-base"
                  />
                </div>
              </div>

              {/* Rating */}
              <div className="pt-2">
                <p className="text-gray-700 font-medium mb-3">Course Rating</p>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <label
                      key={num}
                      className="relative flex items-center justify-center cursor-pointer group"
                    >
                      <input
                        type="radio"
                        name="rating"
                        value={num}
                        checked={feedback.rating === String(num)}
                        onChange={handleChange}
                        className="absolute opacity-0 cursor-pointer"
                      />
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200
                        ${feedback.rating === String(num) 
                          ? 'bg-yellow-400 scale-110 shadow-lg' 
                          : 'bg-gray-200 group-hover:bg-yellow-200 group-hover:scale-105'}`}
                      >
                        <span className="text-base font-semibold">{num}</span>
                        <svg className="w-4 h-4 text-yellow-600 absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      </div>
                    </label>
                  ))}
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>Poor</span>
                  <span>Excellent</span>
                </div>
              </div>

              {/* Feedback */}
              <div>
                <label className="block text-gray-700 font-medium mb-2" htmlFor="feedbackText">
                  Your Feedback <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="feedbackText"
                  id="feedbackText"
                  placeholder="Write your feedback..."
                  rows={5}
                  required
                  value={feedback.feedbackText}
                  onChange={handleChange}
                  className="input-base"
                />
              </div>

              <button
                disabled={submitted}
                type="submit"
                className="button-primary"
              >
                Submit Feedback
              </button>
            </form>
          </div>

          {/* Feedback List */}
          <div className="card-surface">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-white">
              <h2 className="text-xl font-bold">Submitted Feedbacks</h2>
              <p className="text-blue-100 text-sm">View all student feedback</p>
            </div>
            
            <div className="p-6">
              {allFeedback.length === 0 ? (
                <div className="text-center py-10">
                  <svg className="w-16 h-16 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path>
                  </svg>
                  <p className="text-gray-500 mt-4">No feedback yet.</p>
                </div>
              ) : (
                <FeedbackList feedbacks={allFeedback} />
              )}
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-gray-100 text-gray-600 p-3 rounded-t-2xl mt-12 ring-1 ring-black/5">
        <p className="text-center text-sm">
          &copy; 2025 Frontify Computer IT Center • Student Feedback App
        </p>
      </footer>
    </div>
  );
}