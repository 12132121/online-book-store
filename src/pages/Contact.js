import Header from "../components/Header";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

function Contact() {
  return (
    <>
      <Header subtitle="Contact us" />
      <NavBar />

      <main>
        <section>
          <h2>Get in Touch</h2>
          <p>If you have any questions, feel free to contact us.</p>
          <ul>
            <li>
              <strong>Email:</strong>{" "}
              <a href="mailto:12132121@students.liu.edu.lb">
                12132121@students.liu.edu.lb
              </a>
            </li>
            <li>
              <strong>WhatsApp:</strong>{" "}
              <a href="https://wa.me/+961987654">
                Chat with us on WhatsApp
              </a>
            </li>
          </ul>
        </section>

        <section>
          <h2>Store Hours</h2>
          <p>Monday to Friday</p>
          <p>8:00 AM - 4:00 PM</p>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Contact;