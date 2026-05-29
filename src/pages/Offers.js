import { Link } from "react-router-dom";
import Header from "../components/Header";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

function Offers() {
  return (
    <>
      <Header subtitle="Special offers on selected books" />
      <NavBar />

      <main>
        <section>
          <h2>Special Offers</h2>
          <p>Check our current discounts on selected books.</p>
        </section>

        <section>
          <h2>Offer Table</h2>
          <table>
            <caption>Book Offers</caption>
            <tbody>
              <tr>
                <th>Category</th>
                <th>Book Title</th>
                <th>Old Price</th>
                <th>New Price</th>
              </tr>
              <tr>
                <td>Crime</td>
                <td>Murder on the Orient Express</td>
                <td>$20</td>
                <td>$15</td>
              </tr>
              <tr>
                <td>Business</td>
                <td>Think and Grow Rich</td>
                <td>$18</td>
                <td>$14</td>
              </tr>
              <tr>
                <td>Technology</td>
                <td>Information Technology</td>
                <td>$25</td>
                <td>$19</td>
              </tr>
              <tr>
                <td>Sports</td>
                <td>Easy Strength</td>
                <td>$16</td>
                <td>$12</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section>
          <h2>More Information</h2>
          <p>Visit the books page to browse all categories and titles.</p>
          <p>
            <Link to="/books">Go to Books Page</Link>
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Offers;