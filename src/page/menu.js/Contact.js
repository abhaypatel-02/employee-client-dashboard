import React, { useEffect, useState } from "react";
import Layout from "../Layout";
import Load from "../../components/Load/Load";

const Contact = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API/data fetch
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <>
      <Layout />
      {loading ? (
        <Load /> // Loader show
      ) : (
        <div className="dashboard">
          <h1>Contact Us</h1>

          <div className="recent">
            <h2>Send a Message</h2>
            <form className="contact-form">
              <label>Name</label>
              <input type="text" placeholder="Your Name" required />

              <label>Email</label>
              <input type="email" placeholder="Your Email" required />

              <label>Message</label>
              <textarea placeholder="Your Message" rows="5" required></textarea>

              <button type="submit" className="save-btn">
                Send 
              </button>
              
            </form>
          </div>
          
        </div>
      )}
    </>
  );
};

export default Contact;
