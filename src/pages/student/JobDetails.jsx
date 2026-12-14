import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [qualification, setQualification] = useState("");
  const [skills, setSkills] = useState("");
  const [experience, setExperience] = useState("");

  useEffect(() => {
    const loadJob = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          `http://localhost:9090/jobs/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setJob(response.data);
      } catch (err) {
        console.log("JOB DETAILS ERROR:", err);
        console.log("STATUS:", err.response?.status);
        console.log("DATA:", err.response?.data);
        setError("Unable to load job");
      }
    };

    loadJob();
  }, [id]);

  const handleApply = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:9090/applications",
        {
          jobId: id,
          qualification,
          skills,
          experience: Number(experience)
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage("Application submitted successfully!");
      setError("");
    } catch (err) {
      console.log("APPLICATION ERROR:", err);
      console.log("STATUS:", err.response?.status);
      console.log("DATA:", err.response?.data);

      setError(
        err.response?.data?.message ||
        err.response?.data ||
        "Unable to apply for this job"
      );
    }
  };
    if (error && !job) {
    return (
      <p className="text-red-500 text-center mt-10">
        {error}
      </p>
    );
  }

  if (!job) {
    return (
      <p className="text-center mt-10">
        Loading...
      </p>
    );
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="bg-white p-8 rounded-xl shadow">

        <h1 className="text-3xl font-bold text-blue-600">
          {job.title}
        </h1>

        <p className="text-xl mt-4">
          {job.company}
        </p>

        <p className="text-gray-500 mt-2">
          {job.location}
        </p>

        <p className="mt-6">
          {job.description}
        </p>

        {message && (
          <p className="text-green-600 mt-6">
            {message}
          </p>
        )}

        {error && (
          <p className="text-red-500 mt-6">
            {error}
          </p>
        )}

        <form onSubmit={handleApply} className="mt-8">

          <h2 className="text-2xl font-bold mb-5">
            Apply for this Job
          </h2>

          <input
            type="text"
            placeholder="Qualification"
            value={qualification}
            onChange={(e) => setQualification(e.target.value)}
            className="w-full border p-3 rounded-lg mb-4"
            required
          />

          <input
            type="text"
            placeholder="Skills (Java, Spring Boot, MySQL)"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            className="w-full border p-3 rounded-lg mb-4"
            required
          />

          <input
            type="number"
            placeholder="Years of Experience"
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            className="w-full border p-3 rounded-lg mb-4"
            min="0"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            Submit Application
          </button>

        </form>

      </div>
    </div>
  );
}

export default JobDetails;