"use client"

import { motion } from "framer-motion"
import "./styles/TechStack.css"

const techStack = [
  "TypeScript",
  "C/C++",
  "Python", 
  "ReactJS",
  "React Native",
  "Node.js",
  "Express.js",
  "MySQL",
  "PostgreSQL",
  "Redis",
  "GraphQL",
  "AWS",
  "Docker",
  "JavaScript",
  "Java",
  "Fastify",
  "Prisma",
  "MongoDB",
  "Flutter",
  "N8N",
  "Temporal",
  "Angular"
]

// Duplicate the array for infinite scroll effect
const infiniteTechStack = [...techStack, ...techStack]

export default function TechStack() {
  return (
    <div className="techstack-section">
      <h2 className="techstack-title">My Tech Stack</h2>
      <div className="techstack-carousel-wrapper">
        <div className="techstack-fade-left"></div>
        <div className="techstack-fade-right"></div>
        
        <div className="techstack-embla">
          {/* First row - left direction */}
          <div className="techstack-container animate-scroll">
            {infiniteTechStack.map((tech, index) => (
              <motion.div
                key={`${tech}-row1-${index}`}
                className="techstack-chip"
                initial={false}
                whileHover={{
                  y: -8,
                  scale: 1.05,
                  backgroundColor: "rgba(14, 168, 127, 0.2)",
                  borderColor: "#66ffe0ff",
                  boxShadow: "0 8px 25px rgba(4, 188, 163, 0.3)",
                }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 25,
                  mass: 0.8,
                }}
              >
                <span className="techstack-text">{tech}</span>
              </motion.div>
            ))}
          </div>
          
          {/* Second row - right direction */}
          <div className="techstack-container animate-scroll-slow">
            {infiniteTechStack.map((tech, index) => (
              <motion.div
                key={`${tech}-row2-${index}`}
                className="techstack-chip"
                initial={false}
                whileHover={{
                  y: -8,
                  scale: 1.05,
                  backgroundColor: "rgba(14, 168, 127, 0.2)",
                  borderColor: "#66ffe0ff",
                  boxShadow: "0 8px 25px rgba(4, 188, 163, 0.3)",
                }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 25,
                  mass: 0.8,
                }}
              >
                <span className="techstack-text">{tech}</span>
              </motion.div>
            ))}
          </div>

          {/* Third row - left direction */}
          <div className="techstack-container animate-scroll">
            {infiniteTechStack.map((tech, index) => (
              <motion.div
                key={`${tech}-row3-${index}`}
                className="techstack-chip"
                initial={false}
                whileHover={{
                  y: -8,
                  scale: 1.05,
                  backgroundColor: "rgba(14, 168, 127, 0.2)",
                  borderColor: "#66ffe0ff",
                  boxShadow: "0 8px 25px rgba(4, 188, 163, 0.3)",
                }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 25,
                  mass: 0.8,
                }}
              >
                <span className="techstack-text">{tech}</span>
              </motion.div>
            ))}
          </div>

          {/* Fourth row - right direction
          <div className="techstack-container animate-scroll-slow">
            {infiniteTechStack.map((tech, index) => (
              <motion.div
                key={`${tech}-row4-${index}`}
                className="techstack-chip"
                initial={false}
                whileHover={{
                  y: -8,
                  scale: 1.05,
                  backgroundColor: "rgba(14, 168, 127, 0.2)",
                  borderColor: "#66ffe0ff",
                  boxShadow: "0 8px 25px rgba(4, 188, 163, 0.3)",
                }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 25,
                  mass: 0.8,
                }}
              >
                <span className="techstack-text">{tech}</span>
              </motion.div>
            ))}
          </div> */}
        </div>
      </div>
    </div>
  )
}
