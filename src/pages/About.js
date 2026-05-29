import Header from "../components/Header";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

function About() {
  return (
    <>
      <Header subtitle="Learn more about our mission" />
      <NavBar />

      <main>
        <section>
          <h2>Our Story</h2>
          <p>
            Welcome to our online book store, a place for readers to explore
            and learn.
          </p>
        </section>

        <section>
          <h2>What We Offer</h2>
          <p>We specialize in providing high-quality books</p>
          <ul>
            <li>
              <strong>Crime:</strong> Thrilling mysteries and detective
              stories.
            </li>
            <li>
              <strong>Business:</strong> Insights into economics, success, and
              professional growth.
            </li>
            <li>
              <strong>Technology:</strong> The latest in IT, engineering, and
              digital tools.
            </li>
            <li>
              <strong>Sports:</strong> Books focused on physical strength,
              martial arts, and athleticism.
            </li>
          </ul>
        </section>

        <section>
          <h2>Why Choose Us?</h2>
          <p>
            Our store is designed to help visitors easily browse available
            titles and find great deals through our special offers.
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default About;