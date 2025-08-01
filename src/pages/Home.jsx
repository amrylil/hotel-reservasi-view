"use client";

import { useEffect, useState } from "react";
import { getRooms } from "../services/roomService";
import { Hero } from "../components/Home/Hero";
import { Welcome } from "../components/Home/Welcome";
import { FeaturedRooms } from "../components/Home/FeaturedRooms";
import { Amenities } from "../components/Home/Amenities";
import { Services } from "../components/Home/Services";
import { Testimonials } from "../components/Home/Testimonials";

export default function Home() {
  const [featuredRooms, setFeaturedRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedRooms = async () => {
      try {
        const allRooms = await getRooms();
        setFeaturedRooms(allRooms.slice(0, 3));
      } catch (err) {
        console.error("Error in Home component:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedRooms();
  }, []);

  return (
    <>
      <Hero />
      <Welcome />
      <FeaturedRooms rooms={featuredRooms} loading={loading} />
      <Amenities />
      <Services />
      <Testimonials />
    </>
  );
}
