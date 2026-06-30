import SectionTitle from "../../components/SectionTitle/SectionTitle";
import achievements from "../../data/achievements";
import AchievementCard from "./AchievementCard";

const Achievements = () => {
  return (
    <section
      id="achievements"
      className="relative py-32"
    >
      <div className="mx-auto w-[94%] max-w-[1500px]">

        <SectionTitle
          number="06"
          title="Achievements"
          description="Milestones that reflect my growth through competitive programming, hackathons, and open-source contributions."
        />

        <div className="mt-20 space-y-12">
          {achievements.map((item, index) => (
            <AchievementCard
              key={index}
              achievement={item}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Achievements;