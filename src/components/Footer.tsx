
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Clock, MessageCircle, Calendar } from "lucide-react";
import emailjs from "emailjs-com";

const Footer = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg("");
    setErrorMsg("");

    emailjs
      .send(
        "service_but8zd8", // EmailJS Service ID
        "template_nvf6qln", // EmailJS Template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        "0Pg5I7TeNUP7uN1A1" // EmailJS Public Key
      )
      .then(() => {
        setSuccessMsg("✅ Message sent successfully!");
        setFormData({ name: "", email: "", subject: "", message: "" });
      })
      .catch(() => {
        setErrorMsg("❌ Something went wrong. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <footer id="contact" className="bg-gradient-to-t from-muted/20 to-background border-t border-glass-border">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Contact Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Get In <span className="gradient-text">Touch</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Have questions about AVAL? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="glass-card p-8">
              <h3 className="text-2xl font-bold mb-6">Send Message</h3>
              <p className="text-muted-foreground mb-6">Fill out the form below and we'll get back to you</p>

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-input border border-glass-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-input border border-glass-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-input border border-glass-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="What's this about?"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    rows={4}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-input border border-glass-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    placeholder="Tell us more..."
                  />
                </div>
                <Button type="submit" disabled={loading} className="btn-primary w-full py-3">
                  {loading ? "Sending..." : "Send Message"}
                </Button>
                {successMsg && <p className="text-green-500 mt-3">{successMsg}</p>}
                {errorMsg && <p className="text-red-500 mt-3">{errorMsg}</p>}
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="glass-card p-6 flex items-center gap-4">
                <Mail className="text-primary" size={24} />
                <div>
                  <h4 className="font-semibold">Email</h4>
                  <a href="mailto:support@aval.com" className="text-muted-foreground hover:underline">
                    support@aval.com
                  </a>
                </div>
              </div>

              <div className="glass-card p-6 flex items-center gap-4">
                <Phone className="text-primary" size={24} />
                <div>
                  <h4 className="font-semibold">Phone</h4>
                  <p className="text-muted-foreground">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="glass-card p-6 flex items-center gap-4">
                <MapPin className="text-primary" size={24} />
                <div>
                  <h4 className="font-semibold">Location</h4>
                  <p className="text-muted-foreground">New York, NY, USA</p>
                </div>
              </div>

              <div className="glass-card p-6 flex items-center gap-4">
                <Clock className="text-primary" size={24} />
                <div>
                  <h4 className="font-semibold">Business Hours</h4>
                  <p className="text-muted-foreground">Mon - Fri, 9am - 6pm</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
