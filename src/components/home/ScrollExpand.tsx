'use client';

import Image, { StaticImageData } from 'next/image';
import { useEffect, useRef, useState } from 'react';

interface ScrollExpandProps {
  image: StaticImageData | string;
  videoSrc?: string;
  fallbackSources?: string[];
}

const ScrollExpand = ({
  image,
  videoSrc,
  fallbackSources = [],
}: ScrollExpandProps) => {
  const scrollExpandRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [currentSrcIndex, setCurrentSrcIndex] = useState(-1);
  const [hasVideoError, setHasVideoError] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  const activeSrc =
    currentSrcIndex === -1 ? videoSrc : fallbackSources[currentSrcIndex] || '';

  // Ensure muted autoplay and intersection observer control
  useEffect(() => {
    const video = videoRef.current;
    if (!video) {return;}

    video.defaultMuted = true;
    video.muted = true;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.15 }
    );

    if (scrollExpandRef.current) {
      observer.observe(scrollExpandRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [activeSrc]);

  const handleVideoError = () => {
    if (currentSrcIndex + 1 < fallbackSources.length) {
      setCurrentSrcIndex((prev) => prev + 1);
    } else {
      setHasVideoError(true);
    }
  };

  return (
    <figure
      ref={scrollExpandRef}
      data-cursor-text="Expand"
      data-cursor-variant="explore"
      className="group relative rounded-[20px] overflow-hidden h-[clamp(17rem,70vw,23.75rem)] w-[min(84vw,31.25rem)] shrink-0 snap-start border border-stroke-3/60 dark:border-stroke-7/60 bg-background-2 dark:bg-background-8 transition-shadow duration-300 hover:shadow-2xl select-none">
      
      {/* Fallback Image */}
      {(!isVideoLoaded || hasVideoError || !activeSrc) && (
        <Image
          src={image}
          className="size-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          alt="hero-expanding-featured-card"
          fill
          priority
          unoptimized={typeof image === 'string'}
          sizes="(max-width: 595px) 84vw, 500px"
        />
      )}

      {/* Looping Ambient Video */}
      {activeSrc && !hasVideoError && (
        <video
          ref={videoRef}
          src={activeSrc}
          poster={typeof image === 'string' ? image : image.src}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onLoadedData={() => setIsVideoLoaded(true)}
          onError={handleVideoError}
          className={`size-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 ${
            isVideoLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ objectFit: 'cover', objectPosition: 'center' }}
        />
      )}
    </figure>
  );
};

export default ScrollExpand;
