const Hero = ({ onShopClick }: { onShopClick: () => void }) => {
  return (
    <section className="relative overflow-hidden px-6 md:px-10 pt-16 pb-14">
      {/* Background glow blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-2xl">
        <span className="inline-flex items-center gap-2 text-xs font-medium text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-full px-3 py-1 mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
          New arrivals just dropped
        </span>

        <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight tracking-tight mb-4">
          Next-level gear
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
            for every setup.
          </span>
        </h2>

        <p className="text-slate-400 text-base md:text-lg mb-8 max-w-md leading-relaxed">
          Premium gadgets priced for Nigeria. Fast delivery, real reviews, no
          middlemen.
        </p>

        <div className="flex items-center gap-4">
          <button
            onClick={onShopClick}
            className="bg-blue-500 hover:bg-blue-600 active:scale-95 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-150"
          >
            Shop now
          </button>
          <span className="text-sm text-slate-500">
            Free delivery on orders over ₦50,000
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
