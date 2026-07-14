"use client"
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const NextJsIcon = ({ className = "w-8 h-8" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
    <mask id="mask0" style={{maskType: 'alpha'}} maskUnits="userSpaceOnUse" x="0" y="0" width="180" height="180">
      <circle cx="90" cy="90" r="90" fill="black"/>
    </mask>
    <g mask="url(#mask0)">
      <circle cx="90" cy="90" r="90" fill="black"/>
      <path d="M149.508 157.52L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.165 149.508 157.52Z" fill="url(#paint0)"/>
      <rect x="115" y="54" width="12" height="72" fill="url(#paint1)"/>
    </g>
    <defs>
      <linearGradient id="paint0" x1="109" y1="116.5" x2="144.5" y2="160.5" gradientUnits="userSpaceOnUse">
        <stop stopColor="white"/>
        <stop offset="1" stopColor="white" stopOpacity="0"/>
      </linearGradient>
      <linearGradient id="paint1" x1="121" y1="54" x2="120.799" y2="106.875" gradientUnits="userSpaceOnUse">
        <stop stopColor="white"/>
        <stop offset="1" stopColor="white" stopOpacity="0"/>
      </linearGradient>
    </defs>
  </svg>
);

const NodeJsIcon = ({ className = "w-8 h-8" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 118 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M58.9576 0L117.915 33.8073V67.6146L58.9576 101.422L0 67.6146V33.8073L58.9576 0Z" fill="#3C873A"/>
    <path d="M58.9576 10.7561L107.68 38.9439V60.2712L58.9576 88.459L10.2352 60.2712V38.9439L58.9576 10.7561Z" fill="#1A472B"/>
    <path d="M58.9576 37.0869L81.7585 50.3437V63.3129L58.9576 76.5698L36.1567 63.3129V50.3437L58.9576 37.0869Z" fill="#68A063"/>
  </svg>
);

const MongoDbIcon = ({ className = "w-8 h-8" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M72.2 39.2c0 0-0.8 3.1-3.3 6.3c0 0 0.7 2.3 0.3 4.4c0 0-0.5 2-2.5 3.6c0 0 1.5 2.7 0.8 5.1c0 0-1.2 3-4.2 5.5c0 0 0.4 1.6-0.1 3.4c0 0-1.3 3.2-5 5.4c0 0 2.3 3.6 1.2 6.7c0 0-1.5 4-6.3 6.2c0 0 0.8 1.6 0.4 3.1c0 0-0.7 2.8-3.5 4.7c0 0 3.1 2.6 2.6 5.8c0 0-0.6 3.7-5.4 5.6c0 0 3.5 2.3 3.2 5.5c0 0-0.4 3.4-4.5 5c0 0 0.8 0.9 0.6 2c0 0-0.8 2.2-3.8 3.3c0 0-0.4 1.3-1.2 2.2c0 0-1 1.3-2.7 1.8c0 0 0.6 0.8 0.3 1.6c0 0-0.8 1.7-3.2 2.4c0 0-0.3 0.9-1 1.4c0 0-1.3 1.2-4 1.6c0 0 1.1 0.5 0.8 1.2c0 0-0.8 1.3-3.3 1.7c0 0 0.3 0.5 0 0.9c0 0-0.9 1.1-3.5 1.3c0 0 0.4 0.4 0.1 0.7c0 0-1.2 0.9-4 0.9c0 0 1.9 0.6 1.7 1.2c0 0-0.5 0.7-2.4 0.8c0 0 0.5 0.3 0.2 0.6c0 0-1.1 0.6-3.6 0.5c0 0 1.4 0.5 1.2 0.9c0 0-0.6 0.5-2.3 0.5c0 0-11.2-1.5-21.7-12.3c0 0 6.1-0.7 10.5-4.7c0 0-2.4-0.5-4.5-1.9c0 0 4.3-1.4 7.7-5.3c0 0-2.5-1-4.7-2.8c0 0 3.8-1.7 6.3-5.2c0 0-2.2-1.2-4.1-3.1c0 0 4-2 6.2-5.5c0 0-1.5-1.5-3-3.4c0 0 2.6-1.8 4-4.6c0 0-1.1-1.7-2.2-3.6c0 0 2.5-2.5 3.3-5.8c0 0-0.8-1.8-1.7-3.8c0 0 2.1-1.6 3.3-4.2c0 0-0.7-1.6-1.4-3.3c0 0 2.6-2.4 3.4-5.8c0 0-0.4-1.7-0.8-3.4c0 0 2-2.2 2.7-5c0 0-0.2-1.7-0.6-3.4c0 0 2.3-3.1 2.8-6.3c0 0 0.1-1.8 0.1-3.5c0 0 1.1-2.7 1.8-5.4c0 0 0.3-1.5 0.5-2.9c0 0 1.8-3.4 2.4-6.7c0 0 0.5-1.7 0.6-3.3c0 0 1.5-2.8 2.4-5.5c0 0 0.6-1.5 0.8-2.9c0 0 1.6-3 2.4-5.8c0 0 0.7-1.4 1-2.6c0 0 1.6-3.2 2.4-6c0 0 0.8-1.4 1.1-2.6c0 0 1.6-3.4 2.5-6.4c0 0 0.9-1.4 1.2-2.6c0 0 1.6-3.5 2.5-6.6c0 0 0.6-1 0.9-2c0 0 1.9-3.7 3-6.9c0 0 0.4-0.8 0.6-1.5C64.8 11.3 68.1 10 72.2 10.5C72.2 10.5 73.5 13.5 72.2 39.2z" fill="#00ED64"/>
  </svg>
);

const lineWidth = 80;
const lineHeight = 2;

const LogoBeam = () => {
  return (
    <div className="flex items-center justify-center min-h-52">
      <div className="relative flex items-center">
        <div className="bg-[#000] border border-white/30 rounded-2xl flex items-center justify-center w-14 h-14 p-3">
          <NextJsIcon className="w-8 h-8" />
        </div>
        <div className="relative" style={{ width: `${lineWidth}px`, height: `${lineHeight}px`, backgroundColor: '#FFFFFF', overflow: 'hidden' }}>
          <motion.div
            className="absolute top-0 left-0 h-full w-10 bg-gradient-to-r from-transparent via-black to-transparent opacity-75"
            initial={{ x: '-40px' }}
            animate={{ x: `calc(${lineWidth}px + 40px)` }}
            transition={{
              repeat: Infinity,
              duration: 0.5,
              repeatDelay: 2.5,
              ease: 'linear',
            }}
            style={{ willChange: 'transform' }}
          />
        </div>
        <div className="relative bg-black border-2 border-white/70 rounded-2xl flex items-center justify-center w-16 h-16 p-3 overflow-hidden shadow-[0_0_15px_5px_#dbe0e2]">
          <NodeJsIcon className="w-9 h-9" />
          <motion.div
            className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white to-transparent opacity-30"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{
              duration: 2,
              ease: 'linear',
              repeat: Infinity,
              repeatType: 'loop',
            }}
            style={{ willChange: 'transform' }}
          />
        </div>
        <div className="relative" style={{ width: `${lineWidth}px`, height: `${lineHeight}px`, backgroundColor: '#FFFFFF', overflow: 'hidden' }}>
          <motion.div
            className="absolute top-0 right-0 h-full w-10 bg-gradient-to-r from-transparent via-black to-transparent opacity-75"
            initial={{ x: '40px' }}
            animate={{ x: `calc(-${lineWidth}px - 40px)` }}
            transition={{
              repeat: Infinity,
              duration: 0.5,
              repeatDelay: 3.5,
              ease: 'linear',
            }}
            style={{ willChange: 'transform' }}
          />
        </div>
        <div className="bg-black border border-white/30 rounded-2xl flex items-center justify-center w-14 h-14 p-3">
          <MongoDbIcon className="w-8 h-8" />
        </div>
      </div>
    </div>
  );
};

const data = [50, 40, 300, 320, 500, 350, 200, 230, 500];
const maxData = Math.max(...data);
const chartHeight = 400;
const chartWidth = 800;

const CardWithEffect = ({ children }: { children: React.ReactNode }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      className="relative bg-[#000] flex-1 rounded-xl border border-white/30 p-4 overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ willChange: 'transform' }}
    >
      {isHovered && (
        <div
          className="pointer-events-none absolute rounded-full"
          style={{
            width: '300px',
            height: '300px',
            top: mousePosition.y - 150,
            left: mousePosition.x - 150,
            background: '#5D2CA8',
            filter: 'blur(100px)',
            transform: 'translate(-0%, -0%)',
            zIndex: 10, // Ensure the effect is on top
            willChange: 'transform, top, left',
          }}
        />
      )}
      {children}
    </div>
  );
};

const TechIcons = () => {
  return (
    <div className="flex flex-col justify-center h-full items-center relative">
         <div className="flex flex-row gap-8 justify-center h-full items-center relative">
         <div className="relative bg-black border-2 border-white/70 rounded-2xl flex flex-col items-center justify-center w-20 h-20 p-3 overflow-hidden shadow-[0_0_15px_5px_#dbe0e2]">
          <NextJsIcon className="w-10 h-10" />
          <motion.div
            className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white to-transparent opacity-30"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{
              duration: 2,
              ease: 'linear',
              repeat: Infinity,
              repeatType: 'loop',
            }}
            style={{ willChange: 'transform' }}
          />
          <span className="text-white text-[10px] font-semibold mt-1">Next.js</span>
        </div>
        <div className="relative bg-black border-2 border-white/70 rounded-2xl flex flex-col items-center justify-center w-20 h-20 p-3 overflow-hidden shadow-[0_0_15px_5px_#dbe0e2]">
          <NodeJsIcon className="w-10 h-10" />
          <motion.div
            className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white to-transparent opacity-30"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{
              duration: 2,
              ease: 'linear',
              repeat: Infinity,
              repeatType: 'loop',
            }}
            style={{ willChange: 'transform' }}
          />
          <span className="text-white text-[10px] font-semibold mt-1">Node.js</span>
        </div>
        <div className="relative bg-black border-2 border-white/70 rounded-2xl flex flex-col items-center justify-center w-20 h-20 p-3 overflow-hidden shadow-[0_0_15px_5px_#dbe0e2]">
          <MongoDbIcon className="w-10 h-10" />
          <motion.div
            className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white to-transparent opacity-30"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{
              duration: 2,
              ease: 'linear',
              repeat: Infinity,
              repeatType: 'loop',
            }}
            style={{ willChange: 'transform' }}
          />
          <span className="text-white text-[10px] font-semibold mt-1">MongoDB</span>
        </div>
        </div>

      
      <div className="text-left p-6 mt-4">
        <h1 className="text-white text-2xl font-bold mb-2">Full-Stack Development</h1>
        <p className="text-gray-400 text-lg">Building complete web applications from frontend to backend with modern technologies.</p>
      </div>
    </div>
  );
};

const BentoBox1 = () => {
  const chartRef = useRef(null);
  const [isChartVisible, setIsChartVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsChartVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.5,
      }
    );

    if (chartRef.current) {
      observer.observe(chartRef.current);
    }

    return () => {
      if (chartRef.current) {
        observer.unobserve(chartRef.current);
      }
    };
  }, [chartRef]);

  return (
    <div className="bg-[#000000] flex justify-center items-center min-h-screen p-5 rounded-lg sm:py-24 ">
      <div className="flex flex-col md:flex-row gap-4 w-full max-w-7xl min-h-[800px] md:min-h-[800px] md:h-[800px]">
        <CardWithEffect>
          <div className="flex flex-col justify-between h-full">
            <div className="mb-4 px-6 mt-6">
              <div className="flex justify-between items-center mb-6 pb-2">
                <h2 className="text-white/70 text-xl">Project Analytics</h2>
                <div className="flex items-center">
                  <div className="h-1 bg-black w-8 rounded-lg"></div>
                  <span className="ml-2 text-white/70 text-sm">Performance</span>
                </div>
              </div>
              <div ref={chartRef} className="relative w-full mt-12" style={{ height: chartHeight }}>
                <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-full pl-11">
                  <defs>
                    <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#5D2CA8" />
                      <stop offset="100%" stopColor="transparent" />
                    </linearGradient>
                  </defs>
                  <polyline
                    fill="url(#gradient)"
                    stroke="none"
                    points={`${(0 / (data.length - 1)) * chartWidth},${chartHeight} ${data
                      .map(
                        (value, index) =>
                          `${(index / (data.length - 1)) * chartWidth},${chartHeight - (value / maxData) * chartHeight}`
                      )
                      .join(' ')} ${(data.length - 1) * (chartWidth / (data.length - 1))},${chartHeight}`}
                  />
                  <motion.polyline
                    fill="none"
                    stroke="#5D2CA8"
                    strokeWidth="3"
                    className=""
                    points={data
                      .map(
                        (value, index) =>
                          `${(index / (data.length - 1)) * chartWidth},${chartHeight - (value / maxData) * chartHeight}`
                      )
                      .join(' ')}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: isChartVisible ? 1 : 0 }}
                    transition={{ duration: 1.5, ease: 'easeInOut' }}
                  />
                </svg>
                <div className="absolute top-0 left-0 h-full w-full pointer-events-none">
                  {Array.from(Array(7).keys()).map((i) => (
                    <div
                      key={i}
                      className="absolute left-0 w-full flex items-center text-white/30 text-sm"
                      style={{ top: `${(100 / 6) * i}%` }}
                    >
                      <span className="mr-4">{`${10 + i * 10}%`}</span>
                      <div className="w-full border-t border-white/70"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="text-left p-6 mt-4">
              <h1 className="text-white text-2xl font-bold mb-2">Performance Optimization</h1>
              <p className="text-white/70 text-lg">Building lightning-fast applications with optimized rendering, caching strategies, and efficient code.</p>
            </div>
          </div>
        </CardWithEffect>
        <div className="flex flex-col w-full md:w-1/2 gap-5 h-full md:h-[800px]">
          <CardWithEffect>
            <div className="flex flex-col justify-center h-full">
              <LogoBeam />
              <div className="text-left p-6">
                <h1 className="text-white text-2xl font-bold mb-2">Modern Tech Stack</h1>
                <p className="text-white/70 text-lg">Working with Next.js, TypeScript, Node.js, Express, MongoDB, and cutting-edge frameworks daily.</p>
              </div>
            </div>
          </CardWithEffect>
          <CardWithEffect>
            <TechIcons />
          </CardWithEffect>
        </div>
      </div>
    </div>
  );
};


function Bentodemo() {
  return (
    <div className="h-screen flex items-center justify-center  ">
      <BentoBox1 />
    </div>
  );
}

export default Bentodemo;
          