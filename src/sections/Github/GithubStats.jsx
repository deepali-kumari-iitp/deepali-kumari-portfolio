import github from "../../data/github";
import GithubCard from "./GithubCard";

const GithubStats = () => {
  return (
    <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
      {github.stats.map((item) => (
        <GithubCard
          key={item.title}
          title={item.title}
          value={item.value}
        />
      ))}
    </div>
  );
};

export default GithubStats;