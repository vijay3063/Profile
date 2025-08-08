import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);

    emailjs
      .sendForm(
        "service_3xqycom", // Replace with your EmailJS Service ID
        "template_bfhksjr", // Replace with your EmailJS Template ID
        form.current,
        "5nvqdZGo21Ra-6mm_" // Replace with your EmailJS Public Key
      )
      .then(
        () => {
          setStatusMessage("✅ Message sent successfully!");
          setIsSending(false);
          form.current.reset();
        },
        (error) => {
          setStatusMessage("❌ Failed to send message. Please try again.");
          setIsSending(false);
          console.error("EmailJS Error:", error);
        }
      );
  };

  return (
    <section id="contact" className="bg-[#0f0f1b] text-white py-12">
      <div className="max-w-2xl mx-auto px-4">
        <div className="text-center mb-6">
          <h2 className="text-4xl font-extrabold text-outline inline-block">
            CONTACT ME
          </h2>
          <div className="w-12 h-1 bg-sky-500 mt-2 mx-auto"></div>
        </div>

        <form ref={form} onSubmit={sendEmail} className="space-y-4">
          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
            className="w-full p-3 rounded-md bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
            className="w-full p-3 rounded-md bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            required
            className="w-full p-3 rounded-md bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500"
          ></textarea>
          <button
            type="submit"
            disabled={isSending}
            className={`w-full p-3 rounded-md font-semibold transition ${
              isSending
                ? "bg-purple-400 cursor-not-allowed"
                : "bg-purple-600 hover:bg-purple-700"
            }`}
          >
            {isSending ? "Sending..." : "Send Message"}
          </button>
          {statusMessage && (
            <p className="text-center mt-2 text-sm">{statusMessage}</p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;
