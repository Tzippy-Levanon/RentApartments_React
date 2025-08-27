import React from 'react';
import '../Style/Home.css';

export const Home = () => {
    return (
        <div className="home-container">
            <header className="header">
                <h1>Welcome to Our Apartment Rental Service</h1>
                <p id='a'>Your dream home is just a click away!</p>
            </header>
            <section className="featured-properties">
                {/* <h2>Featured Properties</h2> */}
                <div className="property-card">
                <img src="pic/48950_br_group_pic_950x650_3-683b75f9-b8f5-427d-8f29-cad7d8865ff4.jpg" alt="Property 1" />
                    <h3>Luxury Apartment in the City</h3>
                    <p>3 Beds, 2 Baths - $2500/month</p>
                </div>
                <div className="property-card">
                <img src="pic/466557710.jpg" alt="Property 3" />
                    <h3>Modern Loft with City Views</h3>
                    <p>1 Bed, 1 Bath - $2200/month</p>
                </div>
                <div className="property-card">
                <img src="pic/396306090411720.jpg" alt="Property 2" />
                    <h3>Cozy Cottage by the Beach</h3>
                    <p>2 Beds, 1 Bath - $1800/month</p>
                </div>
                <div className="property-card">
                    <img src="pic/1691906511229147.jpeg" alt="Property 4" />
                    <h3>The specialest apartment for a real rest</h3>
                    <p>4 Beds, 2 Bath - $2500/month</p>
                </div>
                <div className="property-card">
                    <img src="pic/2020101410234355-s.jpg" alt="Property 5" />
                    <h3>The best dream lodge</h3>
                    <p>6 Bed5, 1 Bath - $2800/month</p>
                </div>
                <div className="property-card">
                    <img src="pic/image_30051_9b1815a8f7cf44fdb8c2475b833ddd03.webp" alt="Property 6" />
                    <h3>A hotel that suits everyone's taste</h3>
                    <p>5 Bed5, 1 Bath - $3000/month</p>
                </div>
            </section>
            <section className="about-us">
                <h2>About Us</h2>
                <p>We are dedicated to helping you find the perfect rental property that fits your needs and lifestyle.</p>
            </section>
            <br /><br /><br />
            <footer className="footer">
                <p>Contact us: rentapartments@gmail.com</p>
                <p>Follow us on social media!</p>
            </footer>
        </div>
    );
};

export default Home;