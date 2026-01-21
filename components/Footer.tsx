export default function Footer() {
  return (
    <footer className="mt-10 bg-[#0b1220] py-10 text-white/90">
      <div className="container-max grid gap-8 md:grid-cols-4">
        <div className="text-[26px] font-extrabold text-violet-400">Portfolio</div>

        <div>
          <div className="mb-3 font-semibold text-white">Quick Links</div>
          <div className="space-y-2 text-sm text-white/70">
            <a className="block hover:text-white" href="#home">Home</a>
            <a className="block hover:text-white" href="#about">About</a>
            <a className="block hover:text-white" href="#portfolio">Portfolio</a>
            <a className="block hover:text-white" href="#contact">Contact</a>
          </div>
        </div>

        <div>
          <div className="mb-3 font-semibold text-white">Services</div>
          <div className="space-y-2 text-sm text-white/70">
            <div>Web Development</div>
            <div>UI/UX Design</div>
            <div>Mobile App</div>
          </div>
        </div>

        <div>
          <div className="mb-3 font-semibold text-white">Contact Info</div>
          <div className="space-y-2 text-sm text-white/70">
            <div>yourname@email.com</div>
            <div>Jakarta, Indonesia</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
