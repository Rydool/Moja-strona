"use client";

import { FaCertificate } from "react-icons/fa";

interface CertificateCardProps {
  title: string;
  description: string;
  link?: string;
  image?: string;
}

export default function CertificateCard({ title, description, link, image }: CertificateCardProps) {
  const Wrapper = link ? "a" : "div";

  return (
    <Wrapper href={link} className="block">
      <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition-shadow cursor-pointer fade-in">
        <div className="flex items-center mb-2 space-x-2">
          <FaCertificate className="text-green-500" />
          <h3 className="font-semibold text-xl">{title}</h3>
        </div>

        <p className="mb-4">{description}</p>

        {image && (
          <img
            src={image}
            alt={title}
            className="rounded-lg mt-4 w-full object-contain max-h-64"
          />
        )}
      </div>
    </Wrapper>
  );
}
