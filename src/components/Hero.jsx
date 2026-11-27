
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import avatar from '../assets/about/Sakira-avatar.png';
import { heroContent, personalInfo, socialLinks } from '../data/portfolioData';

const Hero = () => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // Natural, conversational introduction
  const introduction = `
    Hey there! I'm ${personalInfo.firstName}.

    I'm a MERN Stack Developer from Kerala, India,
    and I'm really passionate about creating beautiful,
    responsive, and user-friendly web applications.

    I enjoy working with React, JavaScript, Node.js,
    Express, and MongoDB.

    I love exploring new technologies,
    solving interesting problems,
    and turning creative ideas into real-world projects.

    I'm always excited to learn something new
    and grow as a developer.

    Thanks so much for stopping by.
    Feel free to explore my portfolio.
    I'd love to connect with you!
  `;

  // Wait for browser voices to become available
  const getAvailableVoices = () => {
    return new Promise((resolve) => {
      const speech = window.speechSynthesis;
      const voices = speech.getVoices();

      if (voices.length > 0) {
        resolve(voices);
        return;
      }

      const timeout = setTimeout(() => {
        resolve(speech.getVoices());
      }, 1000);

      speech.onvoiceschanged = () => {
        clearTimeout(timeout);
        resolve(speech.getVoices());
      };
    });
  };

  // Select the best available female-sounding voice
  const getFemaleVoice = (voices) => {
    const femaleNames =
      /female|zira|samantha|aria|jenny|heera|neerja|susan|sonia|libby|google uk english female/i;

    const englishVoices = voices.filter((voice) =>
      voice.lang.toLowerCase().startsWith('en')
    );

    // Prefer Indian English female-sounding voices
    const indianFemale = englishVoices.find(
      (voice) =>
        voice.lang.toLowerCase().includes('in') &&
        femaleNames.test(voice.name)
    );

    if (indianFemale) return indianFemale;

    // Otherwise, use another matching English voice
    const femaleVoice = englishVoices.find((voice) =>
      femaleNames.test(voice.name)
    );

    if (femaleVoice) return femaleVoice;

    // Fallback to Indian English, if available
    return (
      englishVoices.find((voice) =>
        voice.lang.toLowerCase().includes('in')
      ) || englishVoices[0] || voices[0]
    );
  };

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speakIntroduction = () => {
    if (!window.speechSynthesis) {
      alert("Your browser does not support text-to-speech.");
      return;
    }

    const speech = window.speechSynthesis;

    // Stop any previous speech
    speech.cancel();

    const message = new SpeechSynthesisUtterance(
      "Hey there! I'm Sakira. I'm a MERN Stack Developer from Kerala, India. " +
      "I love building beautiful websites and interactive web applications. " +
      "I enjoy working with React, JavaScript, Node.js, Express and MongoDB. " +
      "I'm always learning new technologies and improving my development skills. " +
      "Thank you for visiting my portfolio. I hope you enjoy exploring my work!"
    );

    const voices = speech.getVoices();

    // Choose an available English female-sounding voice
    const preferredVoice = voices.find(voice =>
      /zira|samantha|aria|jenny|heera|neerja|susan/i.test(voice.name)
    );

    if (preferredVoice) {
      message.voice = preferredVoice;
    }

    message.lang = preferredVoice?.lang || "en-IN";
    message.rate = 0.9;
    message.pitch = 1.15;
    message.volume = 1;

    message.onstart = () => {
      setIsSpeaking(true);
      setIsPaused(false);
    };

    message.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };

    message.onerror = (event) => {
      console.error("Speech error:", event.error);
      setIsSpeaking(false);
      setIsPaused(false);
    };

    speech.speak(message);
  }

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
  };

  const navSocials = [
    { name: 'GitHub', url: socialLinks.github },
    { name: 'LinkedIn', url: socialLinks.linkedin },
    { name: 'Instagram', url: socialLinks.instagram },
  ].filter((item) => item.url);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-black text-white"
    >
      {/* Background Decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_50%,rgba(255,42,42,0.16),transparent_45%)]" />

      <div className="absolute top-20 right-10 w-64 h-64 bg-red-600/10 blur-[120px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto min-h-screen px-6 md:px-12 pt-32 pb-16 flex flex-col lg:flex-row items-center justify-between gap-12">

        {/* LEFT CONTENT */}
        <div className="w-full lg:w-1/2 flex flex-col items-start">

          {/* Social Links */}
          <div className="flex items-center gap-5 mb-8">
            {navSocials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="text-white/60 hover:text-red-500 transition-all duration-300 hover:-translate-y-1"
              >
                {social.name}
              </a>
            ))}
          </div>

          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-red-500 font-semibold tracking-widest uppercase text-sm mb-5"
          >
            Welcome to my portfolio
          </motion.p>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-5xl xl:text-7xl font-black tracking-tight leading-tight"
          >
            Hi, I'm

            <span className="block text-red-500 mt-2">
              {personalInfo.firstName}
            </span>

            <span className="block text-white text-2xl sm:text-3xl xl:text-4xl mt-4">
              {heroContent.titleHighlight}
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-white/65 text-base md:text-lg leading-relaxed mt-7 max-w-xl"
          >
            {heroContent.subtitle}
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4 mt-9"
          >
            <a
              href={heroContent.ctaPrimary.href}
              className="px-7 py-3.5 rounded-full bg-red-600 text-white font-semibold hover:bg-red-700 transition-all duration-300 hover:scale-105"
            >
              {heroContent.ctaPrimary.text}
            </a>

            <a
              href={heroContent.ctaSecondary.href}
              className="px-7 py-3.5 rounded-full border border-white/30 text-white font-semibold hover:bg-white hover:text-black transition-all duration-300"
            >
              {heroContent.ctaSecondary.text}
            </a>

            <a
              href={heroContent.ctaResume.href}
              download
              className="px-7 py-3.5 rounded-full bg-white/10 border border-white/20 text-white font-semibold hover:bg-white hover:text-black transition-all duration-300"
            >
              ↓ Download CV
            </a>
          </motion.div>

          {/* Speaking Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-12 p-5 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl w-full max-w-md"
          >
            <div className="flex items-center gap-4">

              {/* Microphone Button */}
              <button
                onClick={speakIntroduction}
                aria-label="Play or pause introduction"
                className="w-14 h-14 shrink-0 rounded-full bg-red-600 flex items-center justify-center hover:bg-red-700 hover:scale-105 transition-all duration-300"
              >
                {isSpeaking && !isPaused ? (
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
                  </svg>
                ) : (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 2a3 3 0 00-3 3v6a3 3 0 006 0V5a3 3 0 00-3-3z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 10a7 7 0 01-14 0m7 7v5m-4 0h8"
                    />
                  </svg>
                )}
              </button>

              {/* Speaking Status */}
              <div className="flex-1">
                <p className="font-semibold text-white">
                  {isSpeaking
                    ? isPaused
                      ? 'Introduction paused'
                      : 'Sakira is speaking...'
                    : 'Meet Sakira'}
                </p>

                <p className="text-white/50 text-sm mt-1">
                  {isSpeaking
                    ? isPaused
                      ? 'Tap to continue listening'
                      : 'Tap to pause'
                    : 'Listen to my introduction'}
                </p>

                {/* Animated Waveform */}
                <div className="flex items-center gap-1 h-6 mt-2">
                  {Array.from({ length: 24 }).map((_, index) => (
                    <motion.span
                      key={index}
                      animate={
                        isSpeaking && !isPaused
                          ? { height: [5, 15, 5] }
                          : { height: 5 }
                      }
                      transition={{
                        duration: 0.5,
                        repeat: Infinity,
                        delay: index * 0.04,
                      }}
                      className="w-1 rounded-full bg-red-500"
                    />
                  ))}
                </div>
              </div>

              {/* Stop Button */}
              {isSpeaking && (
                <button
                  onClick={stopSpeaking}
                  className="text-white/50 hover:text-red-500 text-sm"
                >
                  Stop
                </button>
              )}
            </div>
          </motion.div>
        </div>

        {/* RIGHT SIDE: PERSONAL PHOTO */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative w-full lg:w-1/2 flex justify-center items-center"
        >
          <div className="absolute w-[75%] aspect-square rounded-full bg-red-600/20 blur-[100px]" />

          <div className="relative w-full max-w-[520px] aspect-[4/5] overflow-hidden rounded-[35px] border border-white/15 shadow-[0_0_80px_rgba(255,42,42,0.15)]">
            <img
              src={avatar}
              alt="Fathima Sakira P T - MERN Stack Developer"
              className="w-full h-full object-cover object-center"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-2xl font-black">
                {personalInfo.name}
              </p>

              <p className="text-red-400 font-medium mt-1">
                {heroContent.titleHighlight}
              </p>
            </div>
          </div>

          {/* Floating Developer Badge */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -bottom-5 -left-2 md:left-0 bg-[#171717] border border-white/10 rounded-2xl px-5 py-4 shadow-xl"
          >
            <p className="text-sm text-white/50">Currently exploring</p>
            <p className="text-red-400 font-bold mt-1">
              MERN Stack Development
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="hidden md:flex absolute bottom-5 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-white/40">
        <span className="text-[10px] uppercase tracking-[0.3em]">
          Scroll to explore
        </span>

        <div className="animate-bounce text-red-500 text-xl">
          ↓
        </div>
      </div>
    </section>
  );
};

export default Hero;
