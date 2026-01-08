export function Maintenance() {
  return (
    <div className="min-h-screen bg-[#0C0C0C] text-[#F3F3F3] flex items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <h1 className="font-bebas text-6xl md:text-8xl mb-6 tracking-wide">
          DROP IN PROGRESS
        </h1>
        <p className="text-lg md:text-xl text-[#D9D9D9] mb-8">
          We're currently updating the site. Something big is coming. Stay tuned.
        </p>
        <div className="inline-block px-6 py-3 bg-[#E6B325] text-[#0C0C0C] font-bebas text-xl tracking-wide">
          BE BACK SOON
        </div>
      </div>
    </div>
  );
}

export default Maintenance;
