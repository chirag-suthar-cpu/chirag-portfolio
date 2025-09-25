import React from "react";
import "./Certifications.css";

const Certifications = () => {
  // Sample certificates — replace with your real images
  const certificates = [
    { id: 1, title: "React Developer", image: "/certs/react.png" },
    { id: 2, title: "Frontend Mastery", image: "/certs/frontend.png" },
    { id: 3, title: "Node.js Basics", image: "/certs/node.png" },
    { id: 4, title: "JavaScript Pro", image: "/certs/js.png" },
    { id: 5, title: "HTML & CSS Expert", image: "/certs/htmlcss.png" },
    { id: 6, title: "MongoDB Essentials", image: "/certs/mongo.png" },
  ];

  return (
    <main className="certifications-page">
      <section className="cert-header">
        <h1>My Certifications</h1>
        <p>All my certificates and achievements in one place.</p>
      </section>

      <section className="cert-grid">
        {certificates.map((cert) => (
          <div className="cert-card" key={cert.id}>
            <img src={cert.image} alt={cert.title} />
            <h3>{cert.title}</h3>
          </div>
        ))}
      </section>
    </main>
  );
};

export default Certifications;
