export default function PDFViewer({ url }) {
  return (
    <iframe
      src={url}
      style={{
        width: "100%",
        height: "90vh",
        border: "none",
      }}
      title="PDF Report"
    />
  );
}
