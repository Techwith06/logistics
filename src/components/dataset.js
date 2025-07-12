import React, { useEffect, useState } from "react";
import Papa from "papaparse";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const Dataset = () => {
  const [data, setData] = useState([]);
  const [headers, setHeaders] = useState([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    Papa.parse("/dataset.csv", {
      download: true,
      header: true,
      complete: (results) => {
        setData(results.data.filter(row => Object.keys(row).some(key => row[key]))); // remove empty rows
        setHeaders(results.meta.fields);
      },
      error: (error) => {
        console.error("Error loading CSV:", error);
      },
    });
  }, []);

  const rowsToShow = showAll ? data : data.slice(0, 10);

  return (
    <section style={styles.container}>
      <h1 style={styles.title}>Dataset Viewer</h1>
      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr>
              {headers.map((header, index) => (
                <th key={index} style={styles.th}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rowsToShow.map((row, idx) => (
              <tr key={idx}>
                {headers.map((header, index) => (
                  <td key={index} style={styles.td}>{row[header]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        onClick={() => setShowAll(!showAll)}
        style={{
          ...styles.toggleButton,
          ...(showAll ? styles.stickyButton : {}),
        }}
      >
        {showAll ? (
          <>
            Show Less <FaChevronUp style={styles.icon} />
          </>
        ) : (
          <>
            Show Full Dataset <FaChevronDown style={styles.icon} />
          </>
        )}
      </button>
    </section>
  );
};

const styles = {
  container: {
    padding: "2rem",
    backgroundColor: "#f9f9f9",
    minHeight: "60vh",
    boxSizing: "border-box",
    textAlign: "center",
  },
  title: {
    fontSize: "2rem",
    marginBottom: "1.5rem",
  },
  tableWrapper: {
    overflowX: "auto",
    marginBottom: "1.5rem",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  th: {
    padding: "0.75rem",
    backgroundColor: "#38bdf8",
    color: "#fff",
    textAlign: "left",
    border: "1px solid #ddd",
    position: "sticky",
    top: 0,
    whiteSpace: "nowrap",
    zIndex: 1,
  },
  td: {
    padding: "0.75rem",
    border: "1px solid #ddd",
    fontSize: "0.95rem",
    whiteSpace: "nowrap",
  },
  toggleButton: {
    padding: "0.75rem 1.5rem",
    backgroundColor: "#38bdf8",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "1rem",
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
    transition: "background-color 0.3s",
    marginTop: "1rem",
  },
  stickyButton: {
    position: "fixed",
    bottom: "20px",
    left: "50%",
    transform: "translateX(-50%)",
    zIndex: 1000,
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
  },
  icon: {
    fontSize: "1rem",
  },
};

export default Dataset;
