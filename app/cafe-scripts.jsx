"use client";

import { useState } from "react";
import Script from "next/script";

export default function CafeScripts() {
  const [threeSettled, setThreeSettled] = useState(false);

  return (
    <>
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"
        onReady={() => setThreeSettled(true)}
        onError={() => setThreeSettled(true)}
      />
      {threeSettled && <Script src="/cafe.js?v=6" />}
    </>
  );
}
