"use client";
import React, { useState } from "react";
import { ArrowDown2, MessageEdit } from "iconsax-react";

const AIPoweredTemplates = ({ onSelect }) => {
  const [open, setOpen] = useState(false);

  const templates = [
    {
      title: "A Fresh Season, A Fresh Menu",
      desc: "Don't let the rain stop you! Cozy up with our special for today: a plate of hot, crispy Onion & Cabbage Pakodas with a steaming cup of Ginger Chai",
      img: "/assests/AiTemplate1.png",
    },
    {
      title: "Special Offer Just for You",
      desc: "Celebrate with our festive Thali! Enjoy traditional dishes like Biriyani and more. Limited plates, book now!",
      img: "/assests/AiTemplate2.png",
    },
    {
      title: "Tuesday lunch Special!",
      desc: "The sun's out! Our Patio Power Hour is ON today from 3–6 PM. Grab a refreshing Aperol Spritz and some light bites.",
      img: "/assests/AiTemplate3.png",
    },
    {
      title: "It's Burger O'Clock!",
      desc: "Think juicy burgers, smoky ribs, and all the classic sides. Book your spot before we're full!",
      img: "/assests/AiTemplate4.png",
    },
  ];

  return (
    <div className="w-full mb-8 ">
      {/* Dropdown Header */}
      <div
        className="flex justify-between items-center border border-blue-400 rounded px-3 py-2 cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <div className="flex items-center gap-2">
          <MessageEdit variant="Bold" size={20} color="#16a34a" />
          <span className="font-semibold">AI based smart templates</span>
        </div>
        <ArrowDown2
          size={20}
          className={`transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </div>

      {/* Collapsible Content */}
      {open && (
        <div className="mt-4 grid grid-cols-2 gap-4">
          {templates.map((t, idx) => (
            <div
              key={idx}
              className="bg-white rounded shadow flex flex-col cursor-pointer hover:shadow-lg transition"
              onClick={() => onSelect && onSelect(t)}
            >
              <img
                src={t.img}
                alt={t.title}
                className="rounded w-full h-28 object-cover"
              />
              <div className=" px-3 py-2">
                <h3 className="font-semibold truncate">{t.title}</h3>
                <p className="text-xs text-gray-600 truncate">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AIPoweredTemplates;
