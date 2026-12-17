

"use client";

import { useState } from "react";

export default function BackendTest() {
  const [message, setMessage] = useState("Not connected yet");

  async function checkBackend() {
    try {
      const response = await fetch("http://127.0.0.1:8000/test");

      if (!response.ok) {
        throw new Error("Backend request failed");
      }

      const data = await response.json();

      setMessage(data.message);
    } catch (error) {
      setMessage("Could not connect to the backend.");
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 text-center">
      <button
        onClick={checkBackend}
        className="rounded-xl bg-[#FF9B54] px-6 py-3 font-semibold text-[#153C3C]"
      >
        Test Backend Connection
      </button>

      <p className="mt-5 text-[#F4F7EF]">
        {message}
      </p>
    </div>
  );
}
