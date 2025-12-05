import React from "react";

const Portfolio = () => {
  const contactDetails = {
    email: "myemail@example.com",
    phone: "+123-456-7890",
    address: "123 Developer Lane, Tech City, TC 56789",
    linkedIn: "https://www.linkedin.com/in/username",
    github: "https://github.com/username",
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Kavipriya P</h1>
        
      </header>
      <main style={styles.main}>
        <section style={styles.about}>
          <h2 style={styles.sectionTitle}>About Me</h2>
          <p style={styles.text}>
            I am a college student  passionate about creating solutions for environmental monitoring and alert systems.
            My expertise includes web development, system design, and solving real-world challenges using technology.
          </p>
        </section>
        <section style={styles.interests}>
          <h2 style={styles.sectionTitle}>Interests</h2>
          <p style={styles.text}>
            I enjoy exploring innovative technologies, working on environmental sustainability projects, and learning new programming languages. Outside of coding, I love hiking, photography, and volunteering for community tech events.
          </p>
        </section>
        <section style={styles.education}>
          <h2 style={styles.sectionTitle}>Education</h2>
          <p style={styles.text}><strong>Master of Science in Computer Science</strong> - Tech University (2023)</p>
          <p style={styles.text}><strong>Bachelor of Technology in Information Technology</strong> - Innovation College (2021)</p>
        </section>
        <section style={styles.events}>
          <h2 style={styles.sectionTitle}>Event Participation</h2>
          <p style={styles.text}><strong>Hackathon 2024:</strong> Winner - Developed a smart alert system for natural disasters.</p>
          <p style={styles.text}><strong>TechCon 2023:</strong> Presented a paper on AI-driven environmental monitoring systems.</p>
          <p style={styles.text}><strong>CodeFest 2022:</strong> Finalist - Built a real-time water quality monitoring app.</p>
        </section>
        <section style={styles.contact}>
          <h2 style={styles.sectionTitle}>Contact Me</h2>
          <p style={styles.text}><strong>Email:</strong> <a href={`mailto:${contactDetails.email}`} style={styles.link}>{contactDetails.email}</a></p>
          <p style={styles.text}><strong>Phone:</strong> {contactDetails.phone}</p>
          <p style={styles.text}><strong>Address:</strong> {contactDetails.address}</p>
          <p style={styles.text}><strong>LinkedIn:</strong> <a href={contactDetails.linkedIn} style={styles.link}>{contactDetails.linkedIn}</a></p>
          <p style={styles.text}><strong>GitHub:</strong> <a href={contactDetails.github} style={styles.link}>{contactDetails.github}</a></p>
        </section>
      </main>
      <footer style={styles.footer}>
        <p style={styles.footerText}>© 2025 My Portfolio | Built with ❤️ and React</p>
      </footer>
    </div>
  );
};

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#d9c5c0", // Soft neutral color
    color: "#333", // Dark text for contrast
    padding: "20px 40px",
  },
  header: {
    textAlign: "center",
    padding: "40px 0",
    backgroundColor: "#6f4f4b", // Rich brown header
    color: "#fff", // White text
    borderBottom: "5px solid #3e2b2b", // Darker brown border
  },
  title: {
    fontSize: "3.5rem",
    margin: 0,
  },
  photo: {
    width: "150px",
    height: "150px",
    borderRadius: "50%",
    marginTop: "20px",
    border: "3px solid #fff",
  },
  main: {
    maxWidth: "1000px",
    margin: "30px auto",
  },
  about: {
    marginBottom: "60px",
    padding: "35px",
    backgroundColor: "#6f4f4b", // Rich brown background
    color: "#fff", // White text
    borderRadius: "20px",
  },
  interests: {
    marginBottom: "60px",
    padding: "35px",
    backgroundColor: "#a17c69", // Lighter brown background
    color: "#fff", // White text
    borderRadius: "20px",
  },
  education: {
    marginBottom: "60px",
    padding: "35px",
    backgroundColor: "#3e2b2b", // Dark brown background
    color: "#fff", // White text
    borderRadius: "20px",
  },
  events: {
    marginBottom: "60px",
    padding: "35px",
    backgroundColor: "#8c6b53", // Medium brown background
    color: "#fff", // White text
    borderRadius: "20px",
  },
  sectionTitle: {
    fontSize: "2.2rem",
    color: "#fff", // White text for section titles
    marginBottom: "20px",
  },
  text: {
    fontSize: "1.3rem",
    lineHeight: "1.9",
    color: "#fff", // White text
  },
  link: {
    textDecoration: "none",
    color: "#ffcc99", // Light peach color for links
    fontWeight: "bold",
  },
  contact: {
    marginBottom: "60px",
    padding: "35px",
    backgroundColor: "#6f4f4b", // Rich brown background
    color: "#fff", // White text
    borderRadius: "20px",
  },
  footer: {
    textAlign: "center",
    padding: "35px 0",
    borderTop: "2px solid #3e2b2b", // Dark brown top border
    marginTop: "60px",
    backgroundColor: "#6f4f4b", // Rich brown footer
    color: "#fff", // White text
  },
  footerText: {
    fontSize: "1.3rem",
    margin: 0,
  },
};

export default Portfolio;
