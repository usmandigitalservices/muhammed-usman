'use client'

interface ServiceCardProps {
  title: string
  description: string
  features: string[]
}

function ServiceCard(props: ServiceCardProps) {
  return (
    <div className="h-full">
      <div className="relative flex flex-col h-full p-6 rounded-2xl bg-black border border-white/30 shadow shadow-black/80">
        <div className="mb-5">
          <div className="text-white font-semibold text-lg mb-1">{props.title}</div>
          <div className="text-sm text-white/70 mb-5">{props.description}</div>
          <a className="w-full inline-flex justify-center whitespace-nowrap rounded-lg bg-[#5D2CA8] px-3.5 py-2.5 text-sm font-medium text-white shadow-sm shadow-indigo-950/10 hover:bg-[#5D2CA2] focus-visible:outline-none focus-visible:ring focus-visible:ring-slate-600 transition-colors duration-150" href="#contact">
            Get in Touch
          </a>
        </div>
        <div className="text-slate-200 font-medium mb-3">Includes:</div>
        <ul className="text-slate-400 text-sm space-y-3 grow">
          {props.features.map((feature, index) => {
            return (
              <li key={index} className="flex items-center">
                <svg className="w-3 h-3 fill-emerald-500 mr-3 shrink-0" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
                </svg>
                <span>{feature}</span>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

export default function ServiceCards() {
  return (
    <div>
      <div className="max-w-sm mx-auto grid gap-6 lg:grid-cols-3 items-start lg:max-w-none">

        <ServiceCard
          title="Frontend Development"
          description="Building modern, responsive user interfaces with Next.js, TypeScript, and React."
          features={[
            'Next.js & TypeScript applications',
            'Responsive & mobile-first design',
            'Framer Motion animations',
            'Performance optimization',
          ]} />

        <ServiceCard
          title="Backend & APIs"
          description="Robust server-side solutions with Node.js, Express, and MongoDB for scalable applications."
          features={[
            'RESTful API development',
            'Node.js & Express servers',
            'MongoDB database design',
            'Authentication & authorization',
            'Real-time data with WebSockets',
          ]} />

        <ServiceCard
          title="WordPress Development"
          description="Easy, fast, and affordable no-code website development for small businesses and startups."
          features={[
            'Custom WordPress themes',
            'Plugin configuration & setup',
            'SEO-optimized architecture',
            'Fast & affordable delivery',
          ]} />

      </div>
    </div>
  )
}
