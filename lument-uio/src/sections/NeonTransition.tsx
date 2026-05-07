export const NeonTransition = () => {
    return (
      <section className="relative h-[70vh] overflow-hidden bg-white">
  
        {/* 🌈 Aurora simple */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="
            w-[140%] h-[140%]
            bg-gradient-to-r
            from-pink-500 via-purple-500 to-cyan-400
            blur-[120px]
            opacity-30
            animate-pulse
          " />
        </div>
  
        {/* Fade a oscuro */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black" />
  
      </section>
    );
  };