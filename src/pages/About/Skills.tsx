import { AnimatedOnScroll, Row, Column, Spacer, AdditionalInfo } from "@/components";
import SkillsWrapper from "./SkillsWrapper";
import Skill from "./Skill";

type SkillType = {
  /** Human-readable skill label. */
  skill: string;
  /** Proficiency metadata retained for the content model. */
  level: string;
};

type SkillsProps = {
  items: SkillType[];
};

/** Render the skills collection in the About page. */
const Skills = ({ items }: SkillsProps) => (
  <Row>
    <Column $largeDesktop={2}>
      <AnimatedOnScroll animationIn="fadeIn">
        <AdditionalInfo as="h2">Skills</AdditionalInfo>
        <Spacer />
      </AnimatedOnScroll>
    </Column>
    <Column $largeDesktop={9}>
      <SkillsWrapper>
        {items.map((item) => (
          <Skill key={item.skill} skill={item.skill} level={item.level} />
        ))}
      </SkillsWrapper>
    </Column>
    <Column $largeDesktop={1} />
  </Row>
);

export default Skills;

export type { SkillType };
