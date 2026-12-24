
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <div className="hero-copy">
          <span className="hero-greeting">
            HELLO, WELCOME TO MY PORTFOLIO
          </span>

          <p className="hero-intro">I'm</p>

          <h1>{personalInfo.name}<span>.</span></h1>

          <h2>{personalInfo.role}</h2>

          <p className="hero-description">
            {personalInfo.introduction}
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View My Projects
              <ArrowUpRight size={18} />
            </a>

            <a
              href="/Harini-M-Resume.txt"
              className="btn btn-outline"
              download
            >
              Download Resume
            </a>

            <a href="#contact" className="btn btn-text">
              Contact Me
              <ArrowDown size={17} />
            </a>
          </div>

          <div className="hero-socials">
            <a href={personalInfo.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>

            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </div>

          <p className="scroll-cue">SCROLL TO EXPLORE ↓</p>
        </div>

        <div className="hero-avatar-wrap">
          <div className="hero-image-frame">
            <img
              src={personalInfo.profileImage}
              alt="Harini M"
              className="hero-avatar"
            />
          </div>

          <span className="hero-image-caption">
            FULL STACK DEVELOPER
          </span>
        </div>
      </div>
    </section>
  )
}

export default Hero
