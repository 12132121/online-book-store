import { Link } from "react-router-dom";
import Header from "../components/Header";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import storeImage from "../images/store.jpg";

function Home() {
  return (
    <>
      <Header subtitle="Read more. Learn more. Enjoy more." />
      <NavBar />

      <main>
        <section>
          <h2>Welcome</h2>
          <p>Welcome to our online book store.</p>
          <p>
            This website presents books in different sections and helps
            visitors browse available titles and offers.
          </p>
          <p>
            <Link to="/books">View Our Books</Link>
          </p>
        </section>

        <section>
          <h2>About Our Store</h2>
          <p>Our store provides books for different interests and categories.</p>
          <p>
            Visitors can explore books, learn about the store, check offers,
            and contact us through the website.
          </p>
        </section>

        <section>
          <h2>Store Image</h2>
          <a href={storeImage} target="_blank" rel="noreferrer">
            <img
              src={storeImage}
              alt="Online Book Store"
              width="400"
              height="250"
            />
          </a>
        </section>

        <section>
          <h2>Book Sections</h2>
          <ul>
            <li>
              <Link to="/books#crime">Crime</Link>
            </li>
            <li>
              <Link to="/books#business">Business</Link>
            </li>
            <li>
              <Link to="/books#technology">Technology</Link>
            </li>
            <li>
              <Link to="/books#sports">Sports</Link>
            </li>
          </ul>
        </section>

        <section>
          <h2>Special Offer</h2>
          <p>Check our offers page for discounts on selected books.</p>
          <p>
            <Link to="/offers">View Offers</Link>
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Home;