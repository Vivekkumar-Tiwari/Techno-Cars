export function HeroVisuals() {
  return (
    <div data-name="Hero / Car Visuals" className="relative z-10 mt-12 w-full lg:mt-16">
      <div className="relative flex h-[220px] w-full items-center justify-center overflow-hidden sm:h-[340px] lg:h-[440px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 h-[72%] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(214,161,122,0.28)_0%,rgba(161,99,60,0.16)_42%,rgba(0,0,0,0)_74%)] blur-2xl"
        />
        <div className="hero-car-floor-shadow pointer-events-none absolute bottom-3 left-1/2 h-10 w-[72%] -translate-x-1/2 sm:bottom-5 sm:h-14" />
        <img
          src="/assets/creta-red-hero-user.png"
          alt="Red Hyundai Creta"
          className="relative z-10 h-full w-full object-contain"
        />
      </div>
    </div>
  );
}
