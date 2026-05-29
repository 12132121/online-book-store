import Header from "../components/Header";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

import crimeBook1 from "../images/crime_book1.jpg";
import crimeBook2 from "../images/crime_book2.jpg";
import businessBook1 from "../images/business_book1.jpg";
import businessBook2 from "../images/business_book2.jpg";
import technologyBook1 from "../images/technology_book1.jpg";
import technologyBook2 from "../images/technology_book2.jpg";
import sportBook1 from "../images/sport_book1.jpg";
import sportBook2 from "../images/sport_book2.jpg";

function Books() {
  const sections = [
    {
      id: "crime",
      name: "Crime",
      books: [
        {
          image: crimeBook1,
          title: "Murder on the Orient Express",
          author: "Agatha Christie",
          price: "$15",
        },
        {
          image: crimeBook2,
          title: "Crime Alleys",
          author: "Sherlock Holmes",
          price: "$13",
        },
      ],
    },
    {
      id: "business",
      name: "Business",
      books: [
        {
          image: businessBook1,
          title: "The Business Book",
          author: "DK",
          price: "$18",
        },
        {
          image: businessBook2,
          title: "Think and Grow Rich",
          author: "Napoleon Hill",
          price: "$14",
        },
      ],
    },
    {
      id: "technology",
      name: "Technology",
      books: [
        {
          image: technologyBook1,
          title: "Information Technology",
          author: "Richard Fox",
          price: "$19",
        },
        {
          image: technologyBook2,
          title: "Engineering and Technology 1st Edition",
          author: "Michael Hacker",
          price: "$17",
        },
      ],
    },
    {
      id: "sports",
      name: "Sports",
      books: [
        {
          image: sportBook1,
          title: "Easy Strength",
          author: "Dan John",
          price: "$12",
        },
        {
          image: sportBook2,
          title: "The Martial Arts Book",
          author: "Laura Scandiffio",
          price: "$16",
        },
      ],
    },
  ];

  return (
    <>
      <Header subtitle="Browse our book sections" />
      <NavBar />

      <main>
        {sections.map((section) => (
          <section id={section.id} key={section.id}>
            <h2>{section.name}</h2>

            <div className="book-row">
              {section.books.map((book) => (
                <div className="book-item" key={book.title}>
                  <img
                    src={book.image}
                    alt={book.title}
                    width="150"
                    height="200"
                  />
                  <p>Title: {book.title}</p>
                  <p>Author: {book.author}</p>
                  <p>Price: {book.price}</p>
                  <button>Get</button>
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>

      <Footer />
    </>
  );
}

export default Books;