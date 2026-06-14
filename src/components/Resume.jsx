import AboutMe from "./AboutMe";
import Projects from "./Projects";
import Skills from "./Skills";
import Contact from "./Contact";

function Resume() {
  return (
    <section>
      <Contact />
      <AboutMe />
      <Projects />
      <Skills />
    </section>
  );
}

export default Resume;
