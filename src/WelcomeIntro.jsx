
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "./WelcomeIntro.css";

export default function WelcomeIntro() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 5500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="welcome-screen"
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="welcome-grid" />

          <div className="welcome-content">

            {/* CUSTOM T LOGO */}
            <motion.svg
              viewBox="0 0 200 200"
              className="brand-mark"
              initial="hidden"
              animate="visible"
            >
              <motion.path
                d="M 20 25 H 180 L 155 65 H 120 V 180 H 80 V 65 H 45 Z"
                fill="#ff7900"
                stroke="#ff7900"
                strokeWidth="3"
                strokeLinejoin="round"
                variants={{
                  hidden: {
                    pathLength: 0,
                    fillOpacity: 0,
                  },
                  visible: {
                    pathLength: 1,
                    fillOpacity: 1,
                    transition: {
                      pathLength: {
                        duration: 2,
                        ease: "easeInOut",
                      },
                      fillOpacity: {
                        delay: 1.8,
                        duration: 0.8,
                      },
                    },
                  },
                }}
                style={{
                  filter: "drop-shadow(0 0 12px #ff7900)",
                }}
              />

              <motion.path
                d="M 20 25 H 180 L 155 65 H 120 V 180 H 80 V 65 H 45 Z"
                fill="none"
                stroke="#ffd18a"
                strokeWidth="2"
                strokeLinejoin="round"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0.5, 1] }}
                transition={{
                  delay: 2,
                  duration: 1.5,
                }}
              />
            </motion.svg>

            {/* BRAND NAME */}
            <div className="brand-name">
              <motion.h1
                className="glitch-word"
                initial={{
                  opacity: 0,
                  y: 35,
                  letterSpacing: "35px",
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  letterSpacing: "12px",
                }}
                transition={{
                  delay: 2.6,
                  duration: 1.1,
                  ease: "easeOut",
                }}
              >
                TITOH
              </motion.h1>

              <motion.div
                className="light-streak"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  delay: 3.1,
                  duration: 0.8,
                }}
              />
            </div>

            <motion.p
              className="welcome-caption"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.7, duration: 0.8 }}
            >
              TECHNOLOGY • CREATIVITY • INNOVATION
            </motion.p>

            <motion.p
              className="welcome-subtitle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 4.2 }}
            >
              WELCOME TO MY DIGITAL WORLD
            </motion.p>
          </div>

          <motion.div
            className="loading-line"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: 5,
              ease: "linear",
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
