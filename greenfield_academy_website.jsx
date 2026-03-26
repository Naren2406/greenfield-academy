import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function GreenfieldAcademy() {
  return (
    <div className="min-h-screen bg-green-50 text-gray-800">
      {/* Header */}
      <header className="bg-green-700 text-white p-6 shadow-md flex items-center gap-4">
        <img
          src="/logo.png"
          alt="Greenfield Academy Logo"
          className="h-14 w-14 object-contain bg-white rounded-full p-1"
        />
        <div>
          <h1 className="text-3xl font-bold">Greenfield Academy</h1>
          <p className="text-sm">Nurturing Young Minds for a Better Future</p>
        </div>
      </header>

      {/* Hero Section */}
      <section className="p-10 text-center">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-4"
        >
          Welcome to Greenfield Academy
        </motion.h2>
        <p className="max-w-xl mx-auto mb-6">
          A place where education meets excellence. We provide quality
          education with strong values and modern teaching methods.
        </p>
        <Button onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
          Apply Now
        </Button>
      </section>

      {/* About Section */}
      <section className="p-10 grid md:grid-cols-2 gap-6">
        <Card className="rounded-2xl shadow-lg">
          <CardContent className="p-6">
            <h3 className="text-2xl font-semibold mb-2">About Us</h3>
            <p>
              Greenfield Academy is committed to providing holistic education
              that nurtures academic excellence, creativity, and character
              development.
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-lg">
          <CardContent className="p-6">
            <h3 className="text-2xl font-semibold mb-2">Our Vision</h3>
            <p>
              To create responsible global citizens who contribute positively
              to society through knowledge and innovation.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Courses Section */}
      <section className="p-10">
        <h2 className="text-3xl font-bold text-center mb-6">Our Subjects</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            "Mathematics",
            "Science",
            "Social Science",
            "English",
            "Computer Science",
            "Physical Education",
          ].map((subject, index) => (
            <Card key={index} className="rounded-2xl shadow-md">
              <CardContent className="p-4 text-center">
                <h4 className="font-semibold">{subject}</h4>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Principal Section */}
      <section className="p-10 text-center bg-green-100">
        <h2 className="text-3xl font-bold mb-4">Principal's Message</h2>
        <p className="max-w-xl mx-auto">
          "At Greenfield Academy, we believe in shaping not just students but
          future leaders. Education here is a journey of discovery and growth."
        </p>
        <p className="mt-4 font-semibold">Ms. Puja Lakshmi</p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="p-10 text-center">
        <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
        <p>Email: info@greenfieldacademy.edu</p>
        <p>Phone: +91 89779 42722</p>
        <p>Address: Jayabheri Park, Ruby Block, Kompally, Hyderabad</p>
      </section>

      {/* Footer */}
      <footer className="bg-green-700 text-white text-center p-4">
        © {new Date().getFullYear()} Greenfield Academy. All rights reserved.
      </footer>
    </div>
  );
}
