import { useState, useEffect } from "react";
import { Pie, Bar } from "react-chartjs-2";
import axios from "axios";
import "chart.js/auto";
import { SERVER_URL } from "../../../router";

const AnalyticsComponent = () => {
  const [loading, setLoading] = useState(true);
  const [analyticsData, setAnalyticsData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${SERVER_URL}/api/v1/analytics/`
        );
        setAnalyticsData(response.data);
      } catch (error) {
        console.error("Error fetching analytics:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // 🔒 SAFETY: prevent crash before data loads
  if (loading) {
    return <div className="text-center mt-10">Loading analytics...</div>;
  }

  if (!analyticsData) {
    return <div className="text-center mt-10">No analytics data</div>;
  }

  return (
    <div className="grid grid-cols-5 gap-6">
      {/* USE BY */}
      <div className="col-span-1 bg-white rounded-lg shadow-lg p-4">
        <h2 className="text-xl font-semibold mb-4">
          {analyticsData.useby?.title || "No data"}
        </h2>
        <Pie
          data={{
            labels: analyticsData.useby?.labels || [],
            datasets: [
              {
                data: analyticsData.useby?.data || [],
              },
            ],
          }}
        />
      </div>

      {/* EXPIRY */}
      <div className="col-span-2 bg-white rounded-lg shadow-lg p-4">
        <h2 className="text-xl font-semibold mb-4">
          {analyticsData.expiry?.title || "No data"}
        </h2>
        <Bar
          data={{
            labels: analyticsData.expiry?.labels || [],
            datasets: [
              {
                label: analyticsData.expiry?.title || "",
                data: analyticsData.expiry?.data || [],
              },
            ],
          }}
        />
      </div>

      {/* STATUS */}
      <div className="col-span-2 bg-white rounded-lg shadow-lg p-4">
        <h2 className="text-xl font-semibold mb-4">
          {analyticsData.status?.title || "No data"}
        </h2>
        <Bar
          data={{
            labels: analyticsData.status?.labels || [],
            datasets: [
              {
                label: analyticsData.status?.title || "",
                data: analyticsData.status?.data || [],
              },
            ],
          }}
        />
      </div>
    </div>
  );
};

export default AnalyticsComponent;