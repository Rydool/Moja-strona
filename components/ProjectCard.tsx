"use client";

import { motion } from "framer-motion";
import { FaRobot } from "react-icons/fa";

interface ProjectCardProps {
  title: string;
  description: string;
  image?: string;
  link?: string;
}

export default function ProjectCard({ title, description, image, link }: ProjectCardProps) {
  return (
    <motion.div
      className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition-shadow"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex items-center mb-2 space-x-2">
        <FaRobot className="text-blue-500" />
        <h3 className="font-semibold text-xl">{title}</h3>
      </div>
      <p className="mb-4">{description}</p>
      {link && (
        <a href={link} className="text-white bg-blue-500 px-4 py-2 rounded hover:bg-blue-600 transition">
          Zobacz projekt
        </a>
      )}
      {image && <img src={image} alt={title} className="rounded-lg mt-4" />}
    </motion.div>
  );
}