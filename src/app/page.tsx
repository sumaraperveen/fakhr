"use client";

import React from "react";

const Home: React.FC = () => {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-4">Welcome to Fakhar Zaman's Fan Page</h2>
      <img
        src="/fkhr.jpeg"
        alt="Fakhar Zaman"
        className="mx-auto rounded-2xl shadow-lg w-64"
      />
      <p className="mt-4 text-lg">
        Fakhar Zaman is a Pakistani international cricketer and opening batsman, 
        known for his aggressive style and record-breaking innings.
      </p>
    </div>
  );
};

export default Home;
