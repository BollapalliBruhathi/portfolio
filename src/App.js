import React from "react";

export default function App() {
  return (
    <div style={{ minHeight: "100vh", background: "#e6f0ff", padding: "20px", fontFamily: "Times New Roman" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <h1 style={{ textAlign: "center" }}>Bollapalli Bruhathi</h1>
        <p style={{ textAlign: "center" }}>Golang Developer | Backend Engineer</p>

        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <a href="https://github.com/BollapalliBruhathi" target="_blank">GitHub</a> | 
          <a href="https://linkedin.com/in/bruhathi-bollapalli" target="_blank"> LinkedIn</a> | 
          <a href="https://leetcode.com/u/BruhathiBollapallI" target="_blank"> LeetCode</a>
        </div>

        <h2>Career Summary</h2>
        <p>
          Golang Developer with 1 year of experience at Tectoro, specializing in designing
          high-performance RESTful APIs and scalable microservices.
        </p>
      </div>
    </div>
  );
}
