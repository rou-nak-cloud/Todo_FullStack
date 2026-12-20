const Header = () => {
  return (
    <>
      <div className="header p-5 relative w-full">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-center overflow-hidden select-none"
        >
          <span className="text-[clamp(2rem,5vw,7rem)] font-black tracking-widest text-amber-800/15 uppercase whitespace-nowrap leading-none">
            TODO
          </span>
        </div>
        <h2 className="text-3xl text-center text-orange-500">Full Stack</h2>
      </div>
    </>
  );
};

export default Header;
