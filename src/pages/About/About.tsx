import { useQueryClient } from "@tanstack/react-query";

import { ContentWrapper, HideDesktop, Loading, Spacer } from "@/components";
import { RouteErrorState } from "@/components/ErrorDisplay";
import Bio from "./Bio";
import type { BioType } from "./Bio";
import Clients from "./Clients";
import type { ClientsType } from "./Clients";
import Intro from "./Intro";
import Skills from "./Skills";
import type { SkillType } from "./Skills";
import Work from "./Work";
import type { WorkType } from "./Work";
import { useContent } from "@/hooks";
import { sizes } from "@/style";
import Seo from "@/seo";

/** Composes the professional profile, timeline, skills, and clients sections. */
const About = () => {
  const queryClient = useQueryClient();
  const work = useContent<{ work: WorkType[] }>("work");
  const skills = useContent<{ skills: SkillType[] }>("skills");
  const clients = useContent<{ clients: ClientsType[] }>("clients");
  const bio = useContent<{ bio: BioType[] }>("bio");
  const pending = [work, skills, clients, bio].some((query) => query.isLoading);
  const failed = [work, skills, clients, bio].find((query) => query.error)?.error;

  return (
    <>
      <Seo
        title="About"
        description="Learn about Matt Lohmann's experience, clients, skills, and work as a Senior Frontend Engineer."
        path="/about"
      />
      <ContentWrapper
        style={
          pending ? { minHeight: `calc(100dvh + ${sizes.footer}px)` } : undefined
        }
      >
        <HideDesktop>
          <Spacer size="xl" />
        </HideDesktop>
        <Intro />
        <Spacer />
        {pending ? (
          <Loading />
        ) : failed ? (
          <RouteErrorState
            headingAs="h2"
            id="about-error-title"
            title="Profile details could not be loaded"
            message="Please try again, or connect with me on LinkedIn."
            onRetry={() => {
              for (const key of ["work", "skills", "clients", "bio"]) {
                void queryClient.resetQueries({
                  queryKey: ["json", key],
                  exact: true,
                });
              }
            }}
          />
        ) : (
          <>
            <Work items={work.data?.work ?? []} />
            <Spacer size="xl" />
            <Skills items={skills.data?.skills ?? []} />
            <Spacer size="xl" />
            <Clients items={clients.data?.clients ?? []} />
            <Spacer size="xl" />
            <Bio items={bio.data?.bio ?? []} />
            <Spacer size="xxl" />
          </>
        )}
      </ContentWrapper>
    </>
  );
};

export default About;
