"use client";

import {Lottie} from "lottie-react";

interface ISticker {
  src: string;
}

export default function Sticker({ src }: ISticker) {
  return (
    <div className="w-32 h-32">
      <Lottie
        src={src}
        loop
        autoplay
      />
    </div>
  );
}