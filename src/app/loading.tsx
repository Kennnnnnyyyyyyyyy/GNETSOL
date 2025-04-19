"use client";
import { motion } from "framer-motion";

const quotes = [
  "Crikey! Even our code’s faster than a kangaroo! 🦘",
  "Building tech with outback-level reliability. 💻🌾",
  "No worries, your app’s loading like a beaut! 🇦🇺",
  "Powered by flat whites and clean code ☕",
  "Making IT easy, mate — that’s the Aussie way!",
  "Fast as a V8 ute on an open highway. 🛻💨",
  "Deploying like a boomerang — fast and returns strong. 🪃",
  "From Bondi to backend — we've got it covered. 🌊📡",
  "Bug-free like a dingo in the bush — well-trained and wild. 🐕‍🦺",
  "Tech that’s tougher than a croc in Darwin. 🐊",
  "Clean code. Cold beer. Classic Aussie dev style. 🍺",
  "Doing dev the way Steve Irwin would: brave and brilliant. 🐍🧑‍💻",
  "Slinging code like throwing prawns on the barbie. 🍤🔥",
  "Built in the bush, tested in the city. 💪",
  "From the land Down Under to the cloud up over ☁️🇦🇺",
];

export default function Loading() {
    const quote = quotes[Math.floor(Math.random() * quotes.length)];
  
    return (
      <div className="h-screen w-full flex items-center justify-center bg-white text-blue-900 px-4 text-center">
        <motion.div
          className="text-xl md:text-2xl font-semibold max-w-xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ repeat: Infinity, duration: 1.6, repeatType: "reverse" }}
        >
          {quote}
        </motion.div>
      </div>
    );
  }