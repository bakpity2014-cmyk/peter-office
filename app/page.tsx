export default function Home() {
  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        padding: "2rem",
      }}
    >
      <h1>Peter Office</h1>
      <p style={{ marginTop: "1rem", color: "#666" }}>
        Welcome to Peter Office.
      </p>
    </main>
  );
}
