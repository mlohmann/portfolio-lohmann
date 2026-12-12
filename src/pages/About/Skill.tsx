import { Column, ListItem, Spacer } from "@/components";
import { AnimatedOnScroll } from "@/components";
import type { SkillType } from "./Skills";

/** Renders one skill record as an animated grid cell. */
const Skill = ({ skill }: SkillType) => (
  <Column $desktop="6-12" $largeDesktop="3-9">
    <AnimatedOnScroll animationIn="fadeInUpMedium">
      <ListItem>{skill}</ListItem>
      <Spacer />
    </AnimatedOnScroll>
  </Column>
);

export default Skill;
