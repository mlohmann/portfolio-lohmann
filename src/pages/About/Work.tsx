import { Fragment } from "react";

import { AnimatedOnScroll, Spacer, Column, AdditionalInfo, HideDesktop } from "@/components";
import AboutCard from "./AboutCard";
import AboutRow from "./AboutRow";
import AboutTimeline from "./AboutTimeline";

/** Employment record returned by the `work` content collection. */
type WorkType = {
  years?: string;
  company: string;
  title: string;
};

type WorkProps = {
  items: WorkType[];
};

/** Displays professional experience in reverse chronological order. */
const Work = ({ items }: WorkProps) => {
  // Reverse a copy so presentation order does not mutate cached query data.
  const reversed = [...items].reverse();

  return (
    <>
      <Spacer />
      <AnimatedOnScroll animationIn="fadeIn">
        <AdditionalInfo as="h2">Professional Timeline</AdditionalInfo>
      </AnimatedOnScroll>
      <Spacer />
      <AboutTimeline>
        {reversed.map((company: WorkType, idx: number) => {
          const displayLayout = idx % 2 === 0 ? "left" : "right";

          return (
            <Fragment key={`${company.company}-${company.title}`}>
              <AboutRow $displayLayout={displayLayout}>
                <Column $desktop={1} $largeDesktop={1} />
                <Column $desktop={5} $largeDesktop={5}>
                  <AnimatedOnScroll animationIn="fadeInUpMedium">
                    <AboutCard
                      displayLayout={displayLayout}
                      title={company.company}
                      text={company.title}
                      years={company.years}
                    />
                  </AnimatedOnScroll>
                </Column>
                <Column $desktop={5} $largeDesktop={5} />
                <Column $desktop={1} $largeDesktop={1} />
              </AboutRow>
              <HideDesktop>
                <Spacer />
              </HideDesktop>
            </Fragment>
          );
        })}
      </AboutTimeline>
    </>
  );
};

export default Work;

export type { WorkType };
