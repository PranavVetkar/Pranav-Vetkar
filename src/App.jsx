import { useEffect, useRef, useState } from 'react';
import SplashCursor from './components/SplashCursor';
function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const typedTextRef = useRef(null);
  const cursorRef = useRef(null);

  useEffect(() => {
    // Navbar Scroll
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Scroll Reveal
      const reveals = document.querySelectorAll('.reveal');
      const windowHeight = window.innerHeight;
      const revealPoint = 100;

      reveals.forEach(reveal => {
        const revealTop = reveal.getBoundingClientRect().top;
        if (revealTop < windowHeight - revealPoint) {
          reveal.classList.add('active');
        }
      });

      // Active link highlighting
      const sections = document.querySelectorAll('section');
      const navLinks = document.querySelectorAll('.nav-links li a');

      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= (sectionTop - 200)) {
          current = section.getAttribute('id');
        }
      });

      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
          link.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger once on load

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Typewriter
    const textArray = [
      "Machine Learning Models",
      "Intelligent Architectures",
      "Data-Driven Solutions",
      "Deep Neural Networks"
    ];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingTimeoutUrl;

    const type = () => {
      if (!typedTextRef.current) return;

      const currentText = textArray[textIndex];

      if (isDeleting) {
        typedTextRef.current.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typedTextRef.current.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
      }

      let typeSpeed = isDeleting ? 50 : 100;

      if (!isDeleting && charIndex === currentText.length) {
        typeSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % textArray.length;
        typeSpeed = 500;
      }

      typingTimeoutUrl = setTimeout(type, typeSpeed);
    };

    typingTimeoutUrl = setTimeout(type, 2000);

    return () => clearTimeout(typingTimeoutUrl);
  }, []);

  return (
    <>
      <SplashCursor />

      <nav className={`navbar glass ${isScrolled ? 'scrolled' : ''}`}>
        <a href="#" className="logo">Pranav<span>.</span>Vetkar</a>
        <div className="menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
        </div>
        <ul className={`nav-links ${isMenuOpen ? 'nav-active' : ''}`}>
          <li><a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a></li>
          <li><a href="#about" onClick={() => setIsMenuOpen(false)}>About</a></li>
          <li><a href="#skills" onClick={() => setIsMenuOpen(false)}>Skills</a></li>
          <li><a href="#projects" onClick={() => setIsMenuOpen(false)}>Work</a></li>
          <li><a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
        </ul>
      </nav>

      <main>
        <section id="home" className="hero">
          <div className="hero-content reveal">
            <div className="badge"><i className="fas fa-terminal"></i> AI Solutions Engineer @ Mphasis Ltd.</div>
            <h1 className="hero-title">Hi, I'm Pranav Vetkar.<br /><span className="gradient-text gradient-animated">Architecting Intelligent Systems</span></h1>
            <div className="typewriter-container">
              <p className="tagline">I engineer <span className="typed-text" ref={typedTextRef}></span><span className="cursor" ref={cursorRef}>_</span></p>
            </div>
            <p className="hero-desc">Over a year of dedicated experience in the AI Solutions space, transforming complex data structures into high-performance machine learning models and scalable AI architectures.</p>
            <div className="cta-group">
              <a href="#projects" className="btn btn-primary"><span>Explore Work</span> <i className="fas fa-arrow-right"></i></a>
              <a href="#contact" className="btn btn-outline"><span>Let's Connect</span></a>
            </div>
          </div>

          <div className="hero-visual reveal right">
            <div className="model-cube">
              <div className="cube">
                <div className="face front"><i className="fas fa-brain"></i></div>
                <div className="face back"><i className="fas fa-network-wired"></i></div>
                <div className="face right"><i className="fas fa-database"></i></div>
                <div className="face left"><i className="fas fa-robot"></i></div>
                <div className="face top"></div>
                <div className="face bottom"></div>
              </div>
            </div>
            <div className="floating-tags">
              <span className="tech-tag t1">TensorFlow</span>
              <span className="tech-tag t2">PyTorch</span>
              <span className="tech-tag t3">LLMs</span>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="section-header reveal">
            <h2 className="section-title">&lt;About /&gt;</h2>
            <div className="line"></div>
          </div>

          <div className="about-container glass reveal">
            <div className="about-text">
              <p>I am an innovative AI-ML Engineer specializing in developing end-to-end artificial intelligence solutions. With a background in Electrical Engineering & IT and hands-on experience as an AI Solutions Intern, I bridge the gap between theoretical machine learning and production-ready applications.</p>
              <p>My work involves designing intelligent architectures, engineering scalable AI products with Vector databases, RAG, and LangChain, fine-tuning LLMs for text generation workflows, and deploying robust full-stack AI pipelines. I am passionate about clean code, scalable infrastructure, and driving measurable business outcomes through AI.</p>

              <div className="stats-grid">
                <div className="stat-box">
                  <span className="stat-num">~1</span>
                  <span className="stat-label">Years Experience</span>
                </div>
                <div className="stat-box">
                  <span className="stat-num">8</span>
                  <span className="stat-label">AI Business Cases</span>
                </div>
                <div className="stat-box">
                  <span className="stat-num">10+</span>
                  <span className="stat-label">AI Projects Built</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="section-header reveal">
            <h2 className="section-title">Tech_Stack</h2>
            <div className="line"></div>
          </div>

          <div className="skills-grid reveal">
            <div className="skill-category glass">
              <div className="category-icon"><i className="fas fa-brain"></i></div>
              <h3>AI & Machine Learning</h3>
              <div className="skill-tags">
                <span>PyTorch</span>
                <span>TensorFlow</span>
                <span>Scikit-Learn</span>
                <span>NLP & LLMs</span>
                <span>Computer Vision</span>
                <span>Deep Learning</span>
              </div>
            </div>

            <div className="skill-category glass">
              <div className="category-icon"><i className="fas fa-code"></i></div>
              <h3>Languages & Core</h3>
              <div className="skill-tags">
                <span>Python</span>
                <span>SQL</span>
                <span>Angular</span>
                <span>Java</span>
              </div>
            </div>

            <div className="skill-category glass">
              <div className="category-icon"><i className="fas fa-server"></i></div>
              <h3>Data Eng & MLOps</h3>
              <div className="skill-tags">
                <span>Docker</span>
                <span>AWS</span>
                <span>Git/GitHub</span>
                <span>Pandas</span>
                <span>NumPy</span>
                <span>FastAPI</span>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="section-header reveal">
            <h2 className="section-title">Featured_Solutions</h2>
            <div className="line"></div>
          </div>

          <div className="projects-grid">
            {/* Project 1 */}
            <div className="project-card glass reveal">
              <div className="project-content">
                <div className="project-meta">
                  <i className="far fa-folder-open"></i>
                  <div className="links">
                    <a href="https://github.com/PranavVetkar" aria-label="GitHub" target="_blank" rel="noreferrer"><i className="fab fa-github"></i></a>
                    <a href="https://prompt-optimizer-murex-sigma.vercel.app/" aria-label="Live Demo" target="_blank" rel="noreferrer"><i className="fas fa-external-link-alt"></i></a>
                  </div>
                </div>
                <h3 className="project-title">Prompt Optimizer Platform</h3>
                <p className="project-desc">Developed an AI prompt optimization platform with over 100 active users. Built pipelines to evaluate response accuracy, reduce LLM inference costs, and standardize prompt engineering.</p>
                <ul className="project-tech">
                  <li>Python/Flask</li>
                  <li>LLM APIs</li>
                  <li>NLP</li>
                  <li>Streamlit</li>
                </ul>
              </div>
            </div>

            {/* Project 2 */}
            <div className="project-card glass reveal" style={{ transitionDelay: '0.1s' }}>
              <div className="project-content">
                <div className="project-meta">
                  <i className="far fa-folder-open"></i>
                  <div className="links">
                  </div>
                </div>
                <h3 className="project-title">RFP AutoGen</h3>
                <p className="project-desc">Developed a GenAI-driven platform extracting requirements from RFP documents using NLP pipelines and automated proposals using LLMs and ChromaDB semantic search.</p>
                <ul className="project-tech">
                  <li>Python/FastAPI</li>
                  <li>LLMs</li>
                  <li>ChromaDB</li>
                  <li>NLP</li>
                </ul>
              </div>
            </div>

            {/* Project 3 */}
            <div className="project-card glass reveal" style={{ transitionDelay: '0.2s' }}>
              <div className="project-content">
                <div className="project-meta">
                  <i className="far fa-folder-open"></i>
                  <div className="links">
                    <a href="https://github.com/PranavVetkar/Final-Quant-Dashboard" aria-label="GitHub" target="_blank" rel="noreferrer"><i className="fab fa-github"></i></a>
                  </div>
                </div>
                <h3 className="project-title">Quant Trading Systems</h3>
                <p className="project-desc">Engineered an algorithmic trading ecosystem using WebSocket streaming data, ML-based price forecasting models, and Monte Carlo risk simulations.</p>
                <ul className="project-tech">
                  <li>PyTorch</li>
                  <li>NumPy/Pandas</li>
                  <li>WebSockets</li>
                  <li>RL</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="contact-container glass reveal">
            <h2 className="section-title">Initialize Connection</h2>
            <p className="contact-text">Currently open to new opportunities in AI Solutions, Machine Learning engineering, and Data Science. Whether you have a question or just want to say hi, my inbox is always open!</p>
            <a href="https://www.linkedin.com/in/pranav-vetkar-4b773a254/" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-large">Say Hello</a>

            <div className="social-links">
              <a href="https://github.com/PranavVetkar" aria-label="GitHub" target="_blank" rel="noreferrer"><i className="fab fa-github"></i></a>
              <a href="https://www.linkedin.com/in/pranav-vetkar-4b773a254/" aria-label="LinkedIn" target="_blank" rel="noreferrer"><i className="fab fa-linkedin-in"></i></a>
              <a href="mailto:pranavv135@gmail.com" aria-label="Email" target="_blank" rel="noreferrer"><i className="fas fa-envelope"></i></a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <p>&copy; {new Date().getFullYear()} Pranav Vetkar. All rights reserved.</p>
        <p className="mono-text">Designed & Built with React & Three.js</p>
      </footer>
    </>
  );
}

export default App;
