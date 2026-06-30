import { heroData } from "../../data/portfolio";

const HeroStats = () => {
  return (
    <div className="mt-14 grid grid-cols-2 gap-6 lg:grid-cols-4">

      {heroData.stats.map((item) => (
        <div
          key={item.label}
          className="group relative overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 hover:border-violet-400/30 hover:shadow-[0_0_40px_rgba(139,92,246,.15)]"
        >
          <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 bg-gradient-to-br from-violet-500/10 via-transparent to-sky-500/10" />
          
          <h2 className="bg-gradient-to-r from-violet-400 to-sky-400 bg-clip-text text-3xl font-bold text-transparent">
            {item.value}
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            {item.label}
          </p>
        </div>
      ))}

    </div>
  );
};

export default HeroStats;