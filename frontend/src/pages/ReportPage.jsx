import { useParams } from "react-router-dom";

export default function ReportPage() {
  const { id } = useParams();

  return (
    <div style={{ padding: "20px" }}>
      <h2>Session Report</h2>
      <p>Report ID: {id}</p>

      {/* PDF Viewer will be added later */}
    </div>
  );
}
