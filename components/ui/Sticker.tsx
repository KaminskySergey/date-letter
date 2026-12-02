"use client";

import {Lottie} from "lottie-react";

export default function Sticker() {
  return (
    <div className="w-32 h-32">
      <Lottie
        src={"/amimations/s1.json"}
        loop
        autoplay
      />
    </div>
  );
}