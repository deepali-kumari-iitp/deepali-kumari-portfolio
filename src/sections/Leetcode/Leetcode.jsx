import SectionTitle from "../../components/SectionTitle/SectionTitle";
import LeetcodeCard from "./LeetcodeCard";

const Leetcode = () => {
  return (
    <section
      id="leetcode"
      className="relative py-32"
    >
      <div className="mx-auto w-[94%] max-w-[1500px]">

        <SectionTitle
          number="08"
          title="LeetCode"
          description="Problem solving plays an important role in my learning journey. I regularly practice data structures and algorithms to improve logical thinking and coding efficiency."
        />

        <LeetcodeCard />

      </div>
    </section>
  );
};

export default Leetcode;