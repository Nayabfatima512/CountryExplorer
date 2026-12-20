import useTheam from "../hooks/useTheam";


export default function NavBar() {
  const {theam,setTheam} = useTheam();
  return (
    <header className="border-b border-line bg-card">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-6 px-5">
        <a href="#" className="flex items-center gap-2.5 font-bold text-ink">
          <span className="text-2xl">🌍</span>
          <span>Country Explorer</span>
        </a>

        <nav className="hidden flex-1 justify-center md:flex">
          <a href="#" className="text-sm font-medium text-[#0f8f8f]">Home</a>
        </nav>

        <div className="hidden w-64 items-center gap-2 rounded-lg border border-line bg-[#f7fafc] px-3 py-2 md:flex">
          <span className="text-[#0f8f8f]">🔍</span>
          <input
            type="text"
            placeholder="Search countries..."
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        <div className="hidden rounded-full bg-slate-100 p-[3px] md:flex ">
          <button onClick={()=>setTheam("light")} className={`h-7 w-7 cursor-pointer rounded-full ${
      theam === "light" ? "bg-[#1e3a5f] text-white" : ""
    }`}>☀</button>
          <button onClick={()=> setTheam("dark")} className={`h-7 w-7 cursor-pointer rounded-full ${
      theam === "dark" ? "bg-[#1e3a5f] text-white" : ""
    }`}>☼</button>
        </div>

        <button className="ml-auto text-2xl text-ink md:hidden" aria-label="Menu">☰</button>
      </div>
    </header>
  );
}