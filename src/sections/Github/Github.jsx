import SectionTitle from "../../components/SectionTitle/SectionTitle";
import GithubStats from "./GithubStats";

const Github = () => {
  return (
    <section
      id="github"
      className="relative py-32"
    >
      <div className="mx-auto w-[94%] max-w-[1500px]">

        <SectionTitle
          number="07"
          title="GitHub"
          description="I enjoy building projects, collaborating through open source, and continuously improving my development workflow through real-world contributions."
        />

        <GithubStats />

      </div>
    </section>
  );
};

export default Github;