import { useEffect, useState } from "react";
import { useAuth } from "../AuthContext";

function ApproveLeave() {
  const [leaves, setLeaves] = useState([]);
  const { user } = useAuth();

  const fetchLeaves = async () => {
    try {
      const res = await fetch("http://localhost:8082/api/leaves/all");
      if (!res.ok) throw new Error("Failed to fetch leaves");
      const data = await res.json();
      setLeaves(data);
    } catch (error) {
      alert("Error fetching leaves");
      console.error(error);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const url = `http://localhost:8082/api/leaves/update-status/${id}?status=${newStatus}&adminName=${user.name}&adminPassword=admin123`;
      const res = await fetch(url, { method: "PUT" });

      if (!res.ok) throw new Error("Failed to update leave status");
      await fetchLeaves();
    } catch (error) {
      alert("Failed to update leave status.");
      console.error(error);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Approve Leaves</h2>
      <table className="table table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th>User</th>
            <th>From</th>
            <th>To</th>
            <th>Reason</th>
            <th>Type</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {leaves.map((leave) => (
            <tr key={leave.id}>
              <td>{leave.user?.name || "Unknown"}</td>
              <td>{new Date(leave.start).toLocaleDateString()}</td>
              <td>{new Date(leave.end).toLocaleDateString()}</td>
              <td>{leave.reason}</td>
              <td>{leave.type}</td>
              <td>{leave.status}</td>
              <td>
                {leave.status === "Pending" && (
                  <>
                    <button
                      className="btn btn-success btn-sm me-2"
                      onClick={() => handleStatusChange(leave.id, "Approved")}
                    >
                      Approve
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleStatusChange(leave.id, "Rejected")}
                    >
                      Reject
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ApproveLeave;
