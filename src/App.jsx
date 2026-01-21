// ===============================
// RFTM CHURCH WEBSITE – FULL REACT PRODUCTION VERSION
// ===============================
// Stack: React + TailwindCSS + Framer Motion
// ===============================

import React from "react";
const YOUTUBE_VIDEO_ID = "sq4tAjpnKNqlF_lS"; // replace with your real video ID
import { motion } from "framer-motion";
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";
import {
  Youtube,
  Image,
  HeartHandshake,
  Phone,
  Mail,
  MapPin,
  Church,
  Calendar,
} from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* ================= HEADER ================= */}
      <header className="bg-red-700 text-white px-6 py-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-4">
          <img src="/RFTM-LOGO.png" alt="RFTM Logo" className="h-14 w-14" />
          <div>
            <h1 className="text-xl md:text-2xl font-bold">
              The Refiner&apos;s Fire Transformation Ministry
            </h1>
            <p className="text-xs">RFTM FREEDOM TO THE CAPTIVES</p>
          </div>
        </div>
        <nav className="hidden md:flex gap-6 font-medium">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#media">Media</a>
          <a href="#give">Give</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* ================= HEADER IMAGE ================= */}
      <div className="h-50 overflow-hidden bg-gray-200">
        <img 
          src="/pstb.jpeg" 
          alt="Header image" 
          className="w-full h-full object-cover object-top opacity-20" 
        />
      </div>

      {/* ================= HERO ================= */}
      <section className="bg-green-700 text-white py-24 text-center px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold mb-6"
        >
          {/* <img src="/RFTM-LOGO.png" alt="RFTM Logo" /> */}
          A Place of Transformation &amp; Revival
        </motion.h2>
        <p className="max-w-3xl mx-auto text-lg mb-8">
          Encounter God&apos;s refining fire through the Word, prayer, worship, and
          the power of the Holy Spirit.
        </p>
        <Button className="bg-white text-red-700 hover:bg-gray-200 text-lg px-8 py-6">
          Join Us Every Sunday – 8AM
        </Button>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="py-20 px-6 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold text-center text-red-700 mb-10">
          About RFTM
        </h3>
        <p className="text-center max-w-4xl mx-auto text-lg">
          The Refiner&apos;s Fire Transformation Ministry is a Christ-centered church
          committed to helping believers grow closer to God through prayer, revival, and total submission to God and in turn helping the believers to be better servants of God that distrubutes the resources He places in their hands, making them a blessing.
        </p>
        <div className="flex flex-col items-center mt-8">
          <img 
            src="/pastor-image.jpeg" 
            alt="Pastor Yemi Babalola" 
            className="w-40 h-30 rounded-full object-cover object-top mb-4 border-4 border-red-700"
          />
          <p className="text-center font-semibold text-2xl text-green-700">
            PASTOR IN CHARGE: PASTOR YEMI BABALOLA
          </p>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section id="services" className="bg-gray-50 py-20 px-6">
        <h3 className="text-3xl font-bold text-center text-red-700 mb-12">
          Service Schedule
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            { title: "Sunday Service", time: "8:00 AM" },
            { title: "Hour of Transformation", time: "Wednesday – 7:30 AM" },
            { title: "Power of Pentecost", time: "2nd Saturday – 7:30 AM" },
            {
              title: "Women Special Prayer Meeting",
              time: "1st Wednesday – 5:00 PM",
            },
          ].map((service, i) => (
            <Card key={i} className="rounded-2xl shadow">
              <CardContent className="p-8 text-center">
                <Calendar className="mx-auto mb-4" />
                <h4 className="font-bold text-lg">{service.title}</h4>
                <p className="mt-2 text-gray-600">{service.time}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* ================= WEEKLY CONTENT ================= */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold text-center text-red-700 mb-10">
          This Week at RFTM
        </h3>
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="rounded-2xl shadow">
            <CardContent className="p-8">
              <h4 className="font-bold text-xl mb-3">Weekly Quote</h4>
              {/* quote of the week image */}
                <img src="quote of the week.png" alt="weekly quote" />

            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow">
            <CardContent className="p-8">
              <h4 className="font-bold text-xl mb-3">Picture of the Week</h4><br />

              <div className="h-56 bg-gray-200 rounded-xl flex items-center justify-center">
              
                <img src="imageoftheweek.jpeg" alt="weekly img"/> 
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* ================= MEDIA ================= */}
      <Card className="rounded-2xl shadow">
  <CardContent className="p-8 text-center space-y-6">
    <div className="aspect-video w-full max-w-3xl mx-auto">
      <iframe
        className="w-full h-full rounded-xl"
        src={`https://youtu.be/dvStrz_gyhU?si=X4Ai1uiplzoZ0xXc}`}
        title="Latest Sermon"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      ></iframe>
    </div>

    <Button
      className="bg-red-700 hover:bg-red-800 text-white text-lg px-8 py-6 flex gap-2 mx-auto"
      onClick={() =>
        window.open(`https://youtu.be/dvStrz_gyhU?si=X4Ai1uiplzoZ0xXc}`, "_blank")
      }
    >
      <Youtube /> Watch latest message on YouTube
    </Button>
  </CardContent>
</Card>
      {/* ================= GIVING ================= */}
      <section id="give" className="py-20 px-6 bg-white">
        <h3 className="text-3xl font-bold text-center text-red-700 mb-10">
          Give &amp; Support the Ministry
        </h3>
        <div className="max-w-xl mx-auto text-center">
          <Card className="rounded-2xl shadow">
            <CardContent className="p-10 space-y-6">
  <HeartHandshake className="mx-auto" size={48} />

  <p className="text-lg">
    Support God&apos;s work through your giving.
  </p>

  <div className="bg-gray-50 rounded-xl p-4 text-left text-sm md:text-base space-y-1">
    <p className="font-semibold text-gray-800">Bank Transfer Details:</p>
    <p>
      <span className="font-semibold">Account Name:</span>{" "}
      The Refiner&apos;s Fire Transformation Ministry
    </p>
    <p>
      <span className="font-semibold">Bank Name:</span>{" "}
      Zenith Bank
    </p>
    <p>
      <span className="font-semibold">Account Number:</span>{" "}
      1219246807
    </p>
  </div>

  {/* Optional button – you can change the text or remove this if not needed 
  <Button className="bg-green-700 hover:bg-green-800 text-white text-lg px-10 py-6">
    Give via Bank Transfer
  </Button>*/}
</CardContent>
          </Card>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="bg-gray-100 py-20 px-6">
        <h3 className="text-3xl font-bold text-center text-red-700 mb-10">
          Contact Us
        </h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto text-center">
          <Card className="rounded-2xl shadow">
  <CardContent className="p-8">
    <Phone className="mx-auto mb-3" />
    <a href="tel:+234XXXXXXXXXX" className="text-green-700 font-semibold">
      +234 805 465 2889
    </a>
  </CardContent>
</Card>
          <Card className="rounded-2xl shadow">
  <CardContent className="p-8">
    <Mail className="mx-auto mb-3" />
    <a
      href="mailto:info@rftmchurch.org"
      className="text-green-700 font-semibold break-all"
    >
      transformationnetwork90@gmail.com
    </a>
  </CardContent>
</Card>
          <Card className="rounded-2xl shadow">
            <CardContent className="p-8">
              <MapPin className="mx-auto mb-3" />
              <p>Transformation Close, Off yemi Ottu Street, Ige Road, Gbenaje Phase 1,Ikola, Command Lagos.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-red-700 text-white py-10 text-center">
        <Church className="mx-auto mb-2" />
        <h4 className="font-bold">
          The Refiner&apos;s Fire Transformation Ministry
        </h4>
        <p className="mt-2 text-sm">
          © {new Date().getFullYear()} All Rights Reserved
        </p>
      </footer>
    </div>
  );
}