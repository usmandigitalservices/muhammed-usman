const NextJsLogo = () => (
  <svg className="h-8 w-auto" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
    <mask id="next-mask" style={{maskType: 'alpha'}} maskUnits="userSpaceOnUse" x="0" y="0" width="180" height="180">
      <circle cx="90" cy="90" r="90" fill="white"/>
    </mask>
    <g mask="url(#next-mask)">
      <circle cx="90" cy="90" r="90" fill="white"/>
      <path d="M149.508 157.52L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.165 149.508 157.52Z" fill="black"/>
      <rect x="115" y="54" width="12" height="72" fill="black"/>
    </g>
  </svg>
);

const ReactLogo = () => (
  <svg className="h-8 w-auto" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="6" fill="#61DAFB"/>
    <g stroke="#61DAFB" strokeWidth="3" fill="none">
      <ellipse cx="50" cy="50" rx="45" ry="17"/>
      <ellipse cx="50" cy="50" rx="45" ry="17" transform="rotate(60 50 50)"/>
      <ellipse cx="50" cy="50" rx="45" ry="17" transform="rotate(120 50 50)"/>
    </g>
  </svg>
);

const ReduxLogo = () => (
  <svg className="h-8 w-auto" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="8" fill="#764ABC"/>
    <ellipse cx="50" cy="50" rx="40" ry="15" stroke="#764ABC" strokeWidth="2.5" fill="none"/>
    <ellipse cx="50" cy="50" rx="40" ry="15" stroke="#764ABC" strokeWidth="2.5" fill="none" transform="rotate(60 50 50)"/>
    <ellipse cx="50" cy="50" rx="40" ry="15" stroke="#764ABC" strokeWidth="2.5" fill="none" transform="rotate(120 50 50)"/>
  </svg>
);

const NodeJsLogo = () => (
  <svg className="h-8 w-auto" viewBox="0 0 118 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M58.9576 0L117.915 33.8073V67.6146L58.9576 101.422L0 67.6146V33.8073L58.9576 0Z" fill="#3C873A"/>
    <path d="M58.9576 10.7561L107.68 38.9439V60.2712L58.9576 88.459L10.2352 60.2712V38.9439L58.9576 10.7561Z" fill="#1A472B"/>
    <path d="M58.9576 37.0869L81.7585 50.3437V63.3129L58.9576 76.5698L36.1567 63.3129V50.3437L58.9576 37.0869Z" fill="#68A063"/>
  </svg>
);

const MongoDbLogo = () => (
  <svg className="h-8 w-auto" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M72.2 39.2c0 0-0.8 3.1-3.3 6.3 0 0 0.7 2.3 0.3 4.4 0 0-0.5 2-2.5 3.6 0 0 1.5 2.7 0.8 5.1 0 0-1.2 3-4.2 5.5 0 0 0.4 1.6-0.1 3.4 0 0-1.3 3.2-5 5.4 0 0 2.3 3.6 1.2 6.7 0 0-1.5 4-6.3 6.2 0 0 0.8 1.6 0.4 3.1 0 0-0.7 2.8-3.5 4.7 0 0 3.1 2.6 2.6 5.8 0 0-0.6 3.7-5.4 5.6 0 0 3.5 2.3 3.2 5.5 0 0-0.4 3.4-4.5 5 0 0 0.8 0.9 0.6 2 0 0-0.8 2.2-3.8 3.3 0 0-0.4 1.3-1.2 2.2 0 0-1 1.3-2.7 1.8 0 0 0.6 0.8 0.3 1.6 0 0-0.8 1.7-3.2 2.4 0 0-0.3 0.9-1 1.4 0 0-1.3 1.2-4 1.6 0 0 1.1 0.5 0.8 1.2 0 0-0.8 1.3-3.3 1.7 0 0 0.3 0.5 0 0.9 0 0-0.9 1.1-3.5 1.3 0 0 0.4 0.4 0.1 0.7 0 0-1.2 0.9-4 0.9 0 0 1.9 0.6 1.7 1.2 0 0-0.5 0.7-2.4 0.8 0 0 0.5 0.3 0.2 0.6 0 0-1.1 0.6-3.6 0.5 0 0 1.4 0.5 1.2 0.9 0 0-0.6 0.5-2.3 0.5 0 0-11.2-1.5-21.7-12.3 0 0 6.1-0.7 10.5-4.7 0 0-2.4-0.5-4.5-1.9 0 0 4.3-1.4 7.7-5.3 0 0-2.5-1-4.7-2.8 0 0 3.8-1.7 6.3-5.2 0 0-2.2-1.2-4.1-3.1 0 0 4-2 6.2-5.5 0 0-1.5-1.5-3-3.4 0 0 2.6-1.8 4-4.6 0 0-1.1-1.7-2.2-3.6 0 0 2.5-2.5 3.3-5.8 0 0-0.8-1.8-1.7-3.8 0 0 2.1-1.6 3.3-4.2 0 0-0.7-1.6-1.4-3.3 0 0 2.6-2.4 3.4-5.8 0 0-0.4-1.7-0.8-3.4 0 0 2-2.2 2.7-5 0 0-0.2-1.7-0.6-3.4 0 0 2.3-3.1 2.8-6.3 0 0 0.1-1.8 0.1-3.5 0 0 1.1-2.7 1.8-5.4 0 0 0.3-1.5 0.5-2.9 0 0 1.8-3.4 2.4-6.7 0 0 0.5-1.7 0.6-3.3 0 0 1.5-2.8 2.4-5.5 0 0 0.6-1.5 0.8-2.9 0 0 1.6-3 2.4-5.8 0 0 0.7-1.4 1-2.6 0 0 1.6-3.2 2.4-6 0 0 0.8-1.4 1.1-2.6 0 0 1.6-3.4 2.5-6.4 0 0 0.9-1.4 1.2-2.6 0 0 1.6-3.5 2.5-6.6 0 0 0.6-1 0.9-2 0 0 1.9-3.7 3-6.9 0 0 0.4-0.8 0.6-1.5C64.8 11.3 68.1 10 72.2 10.5C72.2 10.5 73.5 13.5 72.2 39.2z" fill="#00ED64"/>
  </svg>
);

const TypeScriptLogo = () => (
  <svg className="h-8 w-auto" viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg">
    <rect width="128" height="128" rx="12" fill="#3178C6"/>
    <path d="M82.456 100.576V114.4H46.056V100.576H56.856V52.64H46.056V38.8H72.096V100.576H82.456Z" fill="white"/>
    <path d="M90.696 86.144C90.696 80.144 89.016 75.104 85.656 71.024C82.376 66.864 77.736 64.784 71.736 64.784C67.656 64.784 64.056 65.824 60.936 67.904V64.544H50.136V114.4H60.936V102.184C64.056 104.264 67.656 105.304 71.736 105.304C77.736 105.304 82.376 103.144 85.656 98.824C89.016 94.504 90.696 89.144 90.696 82.744V86.144ZM80.136 84.704C80.136 87.744 79.416 90.304 77.976 92.384C76.616 94.464 74.736 95.504 72.336 95.504C70.376 95.504 68.616 94.944 67.056 93.824V73.784C68.616 72.584 70.376 71.984 72.336 71.984C74.736 71.984 76.616 73.024 77.976 75.104C79.416 77.104 80.136 79.584 80.136 82.544V84.704Z" fill="white"/>
  </svg>
);

const techLogos = [
  { component: NextJsLogo, alt: "Next.js" },
  { component: ReactLogo, alt: "React" },
  { component: ReduxLogo, alt: "Redux" },
  { component: NodeJsLogo, alt: "Node.js" },
  { component: MongoDbLogo, alt: "MongoDB" },
  { component: TypeScriptLogo, alt: "TypeScript" },
];

export default function LogoCarousel() {
  return (
    <div className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
      <ul className="flex items-center justify-center md:justify-start [&_li]:mx-10 animate-infinite-scroll">
        {techLogos.map((logo, index) => {
          const LogoComponent = logo.component;
          return (
            <li key={index} className="flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
              <LogoComponent />
              <span className="text-white/80 text-sm font-medium hidden md:inline">{logo.alt}</span>
            </li>
          );
        })}
      </ul>
      <ul className="flex items-center justify-center md:justify-start [&_li]:mx-10 animate-infinite-scroll" aria-hidden="true">
        {techLogos.map((logo, index) => {
          const LogoComponent = logo.component;
          return (
            <li key={index} className="flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
              <LogoComponent />
              <span className="text-white/80 text-sm font-medium hidden md:inline">{logo.alt}</span>
            </li>
          );
        })}
      </ul>
    </div>
  )
}
