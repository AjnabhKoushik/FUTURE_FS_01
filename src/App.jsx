import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
} from "react-icons/fa";

import { motion } from "framer-motion";

import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

import { TypeAnimation } from "react-type-animation";

function App() {
  const particlesInit = async (main) => {
    await loadFull(main);
  };

  return (
    <>
      {/* PARTICLES */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          background: {
            color: {
              value: "#050816",
            },
          },

          fpsLimit: 120,

          particles: {
            color: {
              value: "#00bfff",
            },

            links: {
              color: "#00bfff",
              distance: 150,
              enable: true,
              opacity: 0.2,
              width: 1,
            },

            move: {
              direction: "none",
              enable: true,
              outModes: {
                default: "bounce",
              },
              random: false,
              speed: 1,
              straight: false,
            },

            number: {
              value: 50,
            },

            opacity: {
              value: 0.4,
            },

            shape: {
              type: "circle",
            },

            size: {
              value: { min: 1, max: 5 },
            },
          },

          detectRetina: true,
        }}
      />

      <div className="gradient1"></div>
      <div className="gradient2"></div>

      <div className="container">
        {/* NAVBAR */}
        <nav>
          <h1>Ajnabh.</h1>

          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>

        {/* HERO */}
        <section className="hero">
          <motion.div
            className="hero-text"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <h2>
              Hi, I'm <span>Ajnabh</span>
            </h2>

            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                2000,
                "React Developer",
                2000,
                "Java Programmer",
                2000,
                "Problem Solver",
                2000,
              ]}
              wrapper="h3"
              repeat={Infinity}
            />

            <p>
              Crafting futuristic web experiences with creativity,
              performance, and impactful engineering.
            </p>

            <div className="buttons">
              <a href="#projects">
                <button>Explore Work</button>
              </a>

              <a href="#contact">
                <button className="outline">Let's Connect</button>
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero-image"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <div className="image-border">
              <img src="/profile.jpg" alt="profile" />
            </div>
          </motion.div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section">
          <motion.h2
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.7 }}
          >
            About Me
          </motion.h2>

          <motion.p
            whileInView={{ opacity: 1 }}
            initial={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            I’m a passionate Full Stack Developer and Computer Science student
            at NIT Patna who loves building modern, scalable, and visually
            immersive applications. My focus lies in blending elegant UI/UX
            with robust backend systems to create products that solve real
            problems.
          </motion.p>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section">
          <h2>Tech Stack</h2>

          <div className="skills-grid">
            {[
              "HTML",
              "CSS",
              "JavaScript",
              "React",
              "Java",
              "Node.js",
              "MongoDB",
              "GitHub",
              "DSA",
              "System Design",
              "OOPS",
              "DBMS",
            ].map((skill, index) => (
              <motion.div
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="card"
                key={index}
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section">
          <h2>Featured Projects</h2>

          <div className="project-grid">
            <motion.div
              whileHover={{ y: -15 }}
              className="project-card"
            >
              <h3>Her Guardian</h3>

              <p>
                AI-powered women safety navigation platform with smart route
                analysis and emergency response integration.
              </p>

              <span>
                React • JWT • Leaflet • Python API
              </span>
            </motion.div>

            <motion.div
              whileHover={{ y: -15 }}
              className="project-card"
            >
              <h3>Smart Traffic System</h3>

              <p>
                Automated traffic signal simulation system built using Java and
                OOPS principles.
              </p>

              <span>Java • AWT • OOPS</span>
            </motion.div>

            <motion.div
              whileHover={{ y: -15 }}
              className="project-card"
            >
              <h3>SIH Tourist Safety</h3>

              <p>
                Smart India Hackathon project focused on intelligent tourist
                monitoring and safety.
              </p>

              <span>Frontend • JavaScript • Team Project</span>
            </motion.div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section">
          <h2>Connect With Me</h2>

          <div className="contact-icons">
            <a href="mailto:ajnabhkoushikbaruah@gmail.com">
              <FaEnvelope />
            </a>

            <a href="https://github.com/AJNABH-KOUSHIK">
              <FaGithub />
            </a>

            <a href="#">
              <FaLinkedin />
            </a>

            <a href="#">
              <FaInstagram />
            </a>
          </div>
        </section>

        <footer>
          <p>Designed & Developed by Ajnabh Koushik Baruah</p>
        </footer>
      </div>
    </>
  );
}

export default App;