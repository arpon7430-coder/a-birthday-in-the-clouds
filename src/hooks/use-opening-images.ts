import { useEffect, useState } from "react";
import rest from "@/assets/images/tv-room-rest.jpg";
import remote from "@/assets/images/tv-room-remote.jpg";
import curtain from "@/assets/images/curtain.jpg";

export function useOpeningImages() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let remaining = 3;
    let active = true;
    const images = [rest, remote, curtain].map((src) => {
      const image = new Image();
      let settled = false;
      const finish = () => {
        if (settled || !active) return;
        settled = true;
        remaining -= 1;
        if (remaining === 0) setReady(true);
      };
      image.onload = finish;
      // A failed image must not leave visitors trapped behind the loader.
      image.onerror = finish;
      image.src = src;
      if (image.complete) finish();
      return image;
    });
    return () => {
      active = false;
      images.forEach((image) => { image.onload = null; image.onerror = null; });
    };
  }, []);
  return ready;
}