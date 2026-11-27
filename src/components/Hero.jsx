
import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

import {
  heroContent,
  personalInfo,
  socialLinks,
} from '../data/portfolioData';

const Hero = () => {
  const videoRef = useRef(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const navSocials = [
    { name: 'GitHub', url: socialLinks.github },
    { name: 'LinkedIn', url: socialLinks.linkedin },
    { name: 'Instagram', url: socialLinks.instagram },
  ].filter((item) => item.url);

  // PLAY INTRODUCTION
  const playIntroduction = async () => {
    const video = videoRef.current;

    if (!video) return;

    try {
      video.currentTime = 0;
      await video.play();
      setIsVideoPlaying(true);
    } catch (error) {
      console.error('Video playback error:', error);
      alert('Unable to play your introduction video.');
    }
  };

  // STOP INTRODUCTION
  const stopIntroduction = () => {
    const video = videoRef.current;

    if (video) {
      video.pause();
      video.currentTime = 0;
    }

    setIsVideoPlaying(false);
  };

  // VIDEO ENDS
  const handleVideoEnd = () => {
    const video = videoRef.current;

    if (video) {
      video.pause();
      video.currentTime = 0;
    }

    setIsVideoPlaying(false);
  };

  return (
    <section
      id="home"
      className="
        relative flex min-h-screen w-full flex-col
        overflow-hidden bg-black text-white
        md:block
      "
    >
      {/* VIDEO BACKGROUND */}

      <div
        className="
          absolute left-0 top-0 z-0
          h-[34svh] min-h-[230px] max-h-[360px] w-full
          md:absolute md:inset-0 md:h-full md:max-h-none
        "
      >
        <video
          ref={videoRef}
          src="/videos/sakira-introduction.mp4"
          playsInline
          preload="auto"
          onLoadedData={() => {
            if (videoRef.current) {
              videoRef.current.pause();
              videoRef.current.currentTime = 0;
            }
          }}
          onEnded={handleVideoEnd}
          onError={() => {
            setIsVideoPlaying(false);
            alert(
              'Unable to load your introduction video. Please check the video file.'
            );
          }}
          className="
            absolute inset-0 h-full w-full
            object-cover object-center
          "
        />
      </div>

      {/* FLOATING PLAY BUTTON */}

      <motion.button
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.8 }}
        onClick={
          isVideoPlaying
            ? stopIntroduction
            : playIntroduction
        }
        aria-label={
          isVideoPlaying
            ? 'Stop introduction video'
            : 'Play introduction video'
        }
        title={
          isVideoPlaying
            ? 'Stop Introduction'
            : 'Watch Introduction'
        }
        className="
          group absolute right-4 top-[17%] z-30
          flex h-11 w-11 items-center justify-center
          rounded-full border border-red-400/80
          bg-red-600 text-white
          shadow-lg
          transition-all duration-300
          hover:scale-110 hover:bg-white
          hover:text-red-600
          sm:right-6 sm:top-1/2 sm:h-14 sm:w-14
          sm:-translate-y-1/2
          md:right-9 md:h-[70px] md:w-[70px]
        "
      >
        <span
          className="
            absolute inset-[-7px]
            rounded-full border border-red-400/40
            transition-all duration-300
            group-hover:inset-[-10px]
            group-hover:border-red-400/80
          "
        />

        {isVideoPlaying ? (
          <svg
            className="h-6 w-6 sm:h-7 sm:w-7"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
          </svg>
        ) : (
          <svg
            className="ml-1 h-6 w-6 sm:h-7 sm:w-7"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        )}

        <span className="sr-only">
          {isVideoPlaying
            ? 'Stop introduction'
            : 'Watch introduction'}
        </span>
      </motion.button>

      {/* MAIN HERO CONTENT */}

      <div
        className="
          relative z-10 mx-auto flex w-full max-w-7xl
          flex-1 items-center
          px-6 pb-20 pt-[36svh]
          sm:px-10
          md:min-h-screen md:px-12
          md:pb-28 md:pt-28
        "
      >
        {/* TEXT CONTAINER — RESTRICTED TO LEFT SIDE */}

        <div className="
          w-full max-w-3xl
          md:w-[52%] md:max-w-[52%]
          lg:w-[48%] lg:max-w-[48%]
        ">

          {/* SOCIAL LINKS */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="
              mb-8 flex items-center gap-6
              md:mb-12
            "
          >
            {navSocials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="
                  text-sm text-white
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:text-red-400
                "
              >
                {social.name}
              </a>
            ))}
          </motion.div>

          {/* WELCOME TEXT */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="
              mb-5 flex items-center gap-3
              md:mb-7
            "
          >
            <span className="h-[2px] w-9 bg-red-500" />

            <p className="
              text-xs font-semibold uppercase
              tracking-[0.3em] text-red-400
              md:text-sm
            ">
              Welcome to my portfolio
            </p>
          </motion.div>

          {/* MAIN HEADING */}

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="
              max-w-full
              text-5xl font-black
              leading-[1.05] tracking-tight
              sm:text-6xl
              md:text-6xl
              lg:text-6xl
              xl:text-7xl
            "
          >
            Hello, I'm

            <span className="mt-3 block text-red-500">
              {personalInfo.firstName}
            </span>
          </motion.h1>

          {/* DEVELOPER TITLE */}

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="
              mt-6 text-xl font-semibold
              text-white sm:text-2xl
              md:mt-7 md:text-2xl
              lg:text-3xl
            "
          >
            {heroContent.titleHighlight}
          </motion.h2>

          {/* DESCRIPTION */}

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="
              mt-5 max-w-xl
              text-base leading-relaxed
              text-white/90
              md:mt-6 md:text-base
              lg:text-lg
            "
          >
            {heroContent.subtitle}
          </motion.p>

          {/* ACTION BUTTONS */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="
              mt-7 flex flex-wrap gap-4
              md:mt-9
            "
          >
            <a
              href={heroContent.ctaPrimary.href}
              className="
                rounded-full bg-red-600
                px-7 py-3.5 font-semibold
                text-white shadow-lg
                shadow-red-600/20
                transition-all duration-300
                hover:scale-105 hover:bg-red-700
              "
            >
              Explore My Work →
            </a>

            <a
              href={heroContent.ctaSecondary.href}
              className="
                rounded-full border
                border-white/60
                px-7 py-3.5 font-semibold
                text-white
                transition-all duration-300
                hover:bg-white hover:text-black
              "
            >
              Get In Touch
            </a>
          </motion.div>

          {/* DOWNLOAD RESUME */}

          <motion.a
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            href={heroContent.ctaResume.href}
            download
            className="
              mt-7 inline-block
              text-sm text-white/80
              underline underline-offset-4
              transition-colors
              hover:text-red-400
            "
          >
            ↓ Download My Resume
          </motion.a>

        </div>
      </div>

      {/* VIDEO STATUS */}

      {isVideoPlaying && (
        <div
          className="
            absolute right-5 top-5 z-20
            flex items-center gap-3
            md:right-8 md:top-8
          "
        >
          <span className="
            h-2 w-2 animate-pulse
            rounded-full bg-red-500
          " />

          <span className="
            text-xs uppercase
            tracking-widest text-white
          ">
            Introduction Playing
          </span>
        </div>
      )}

      {/* SCROLL INDICATOR */}

      {!isVideoPlaying && (
        <div className="
          absolute bottom-7 left-1/2 z-10
          hidden -translate-x-1/2
          flex-col items-center gap-2
          text-white/70 md:flex
        ">
          <span className="
            text-[10px] uppercase
            tracking-[0.3em]
          ">
            Scroll to explore
          </span>

          <div className="
            animate-bounce text-xl text-red-500
          ">
            ↓
          </div>
        </div>
      )}

    </section>
  );
};

export default Hero;
