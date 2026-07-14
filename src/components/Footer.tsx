
export const Footer = () => {
  return(
    <footer className='py-5 bg-black text-white/60 border-t border-white/20'>
    <div className="container">
      <div className='flex flex-col gap-5 sm:flex-row sm:justify-between'>
        <div className="text-center"> &copy; 2024 Muhammed Usman. All rights reserved.</div>
        <ul className='flex justify-center gap-5 text-sm'>
          <li>
            <a href="https://github.com/usmandigitalservices/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
              GitHub
            </a>
          </li>
          <li>
            <a href="mailto:usmandigitalservices@gmail.com" className="hover:text-white transition">
              Email
            </a>
          </li>
          <li>
            <a href="tel:+923282679916" className="hover:text-white transition">
              +923282679916
            </a>
          </li>
        </ul>
      </div>

    </div>
    </footer>
  )
};
