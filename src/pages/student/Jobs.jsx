import { useEffect, useState } from "react";
import { getAllJobs } from "../../services/jobService";
import { Link } from "react-router-dom";
function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadJobs = async () => {
      try {
        const data = await getAllJobs();
        setJobs(data);
      } catch (err) {
        console.log("JOBS ERROR:", err);
        console.log("STATUS:", err.response?.status);
        console.log("DATA:", err.response?.data);
        setError("Unable to load jobs");
      }
    };

    loadJobs();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-blue-600 mb-8">
        Available Jobs
      </h1>

      {error && (
        <p className="text-red-500 text-center">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="bg-white p-6 rounded-xl shadow"
          >
            <h2 className="text-xl font-bold">
              {job.title}
            </h2>

            <p className="text-gray-600 mt-2">
              {job.company}
            </p>

            <p className="text-gray-500 mt-2">
              {job.location}
            </p>

            <p className="mt-4">
              {job.description}
            </p>
            <Link
  to={`/jobs/${job.id}`}
  className="mt-5 block w-full bg-blue-600 text-white text-center py-2 rounded-lg hover:bg-blue-700"
>
  View Details
</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Jobs;