'use client';

import { useRef, useState } from 'react';
import { FaPlay } from 'react-icons/fa';

interface GalleryVideoProps {
  file: string;
  title: string;
}

/**
 * A product video as a slide of the photo gallery, played with sound. play() runs inside the tap
 * itself, which phone browsers accept for sound, and nothing downloads before that tap.
 */
export default function GalleryVideo({ file, title }: GalleryVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const start = () => {
    setStarted(true);
    void ref.current?.play();
  };

  return (
    <div className="relative h-full w-full bg-black">
      <video
        ref={ref}
        src={`/furniture/${file}.mp4`}
        poster={`/furniture/${file}.jpg`}
        preload="none"
        controls={started}
        playsInline
        aria-label={title}
        className="h-full w-full object-contain"
      />
      {!started && (
        <button
          type="button"
          onClick={start}
          aria-label={`تشغيل فيديو ${title}`}
          className="group absolute inset-0 flex items-center justify-center bg-black/10 transition-colors hover:bg-black/25"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-gray-900 shadow-lg">
            <FaPlay className="h-6 w-6 translate-x-0.5" />
          </span>
        </button>
      )}
    </div>
  );
}
