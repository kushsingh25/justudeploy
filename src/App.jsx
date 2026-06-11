import { useState, useEffect, useCallback } from "react";

function DataCard({ post }) {
  return (
    <div style={{
      background: "#ffffff",
      border: "1px solid #e2e8f0",
      borderRadius: "10px",
      padding: "20px",
      display: "flex",
      flexDirection: "column",
      gap: "8px",
      boxShadow: "0 1px 4px rgba(0,0,0,0.06)"
    }}>
      <span style={{
        fontSize: "11px",
        fontWeight: "600",
        color: "#6366f1",
        textTransform: "uppercase",
        letterSpacing: "0.08em"
      }}>
        Post #{post.id}
      </span>
      <h3 style={{
        margin: 0,
        fontSize: "15px",
        fontWeight: "600",
        color: "#1e293b",
        lineHeight: "1.4",
        textTransform: "capitalize"
      }}>
        {post.title}
      </h3>
      <p style={{
        margin: 0,
        fontSize: "13px",
        color: "#64748b",
        lineHeight: "1.6"
      }}>
        {post.body}
      </p>
    </div>
  );
}

function Spinner() {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "16px",
      padding: "80px 20px"
    }}>
      <div style={{
        width: "40px",
        height: "40px",
        border: "3px solid #e2e8f0",
        borderTop: "3px solid #6366f1",
        borderRadius: "50%",
        animation: "spin 0.8s linear infinite"
      }} />
      <p style={{ margin: 0, color: "#64748b", fontSize: "14px" }}>Fetching posts...</p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

function ToastMessage({ message }) {
  return (
    <div style={{
      background: "#fef2f2",
      border: "1px solid #fecaca",
      borderRadius: "8px",
      padding: "16px 20px",
      color: "#dc2626",
      fontSize: "14px",
      maxWidth: "480px",
      margin: "40px auto",
      display: "flex",
      gap: "10px",
      alignItems: "flex-start"
    }}>
      <span style={{ fontSize: "18px", lineHeight: "1" }}>⚠️</span>
      <div>
        <strong style={{ display: "block", marginBottom: "4px" }}>Something went wrong</strong>
        {message}
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div style={{
      textAlign: "center",
      padding: "80px 20px",
      color: "#94a3b8"
    }}>
      <div style={{ fontSize: "48px", marginBottom: "16px" }}>📭</div>
      <h3 style={{ margin: "0 0 8px", color: "#64748b" }}>No posts found</h3>
      <p style={{ margin: 0, fontSize: "14px" }}>The API returned an empty list.</p>
    </div>
  );
}

export default function App() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [fetchKey, setFetchKey] = useState(0);

  const fetchPosts = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setData(null);

    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=12");
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      const json = await response.json();
      setData(json);
    } catch (err) {
      setError(err.message || "Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts, fetchKey]);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f8fafc",
      fontFamily: "'Inter', system-ui, sans-serif"
    }}>
      <header style={{
        background: "#ffffff",
        borderBottom: "1px solid #e2e8f0",
        padding: "20px 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "12px"
      }}>
        <div>
          <h1 style={{ margin: 0, fontSize: "20px", fontWeight: "700", color: "#1e293b" }}>
            Post Explorer
          </h1>
          <p style={{ margin: "2px 0 0", fontSize: "13px", color: "#94a3b8" }}>
            Live data from JSONPlaceholder API
          </p>
        </div>
        <button
          onClick={() => setFetchKey(k => k + 1)}
          disabled={isLoading}
          style={{
            background: isLoading ? "#e2e8f0" : "#6366f1",
            color: isLoading ? "#94a3b8" : "#ffffff",
            border: "none",
            borderRadius: "8px",
            padding: "10px 18px",
            fontSize: "13px",
            fontWeight: "600",
            cursor: isLoading ? "not-allowed" : "pointer",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            transition: "background 0.2s"
          }}
        >
          <span style={{ fontSize: "14px" }}>↻</span>
          Refresh
        </button>
      </header>

      <main style={{ padding: "32px", maxWidth: "1100px", margin: "0 auto" }}>
        {isLoading && <Spinner />}
        {error && !isLoading && <ToastMessage message={error} />}
        {!isLoading && !error && data && data.length === 0 && <EmptyState />}
        {!isLoading && !error && data && data.length > 0 && (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "16px"
          }}>
            {data.map(post => (
              <DataCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
