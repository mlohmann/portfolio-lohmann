import styled from "styled-components";
import { Link } from "@tanstack/react-router";

import { colors, effects, sizes, typography } from "@/style";
import { H1, Paragraph } from "@/components";
import config from "@/data/config";

const Status = styled.section`
  padding-block: ${sizes.spacing.xl}px;
  color: ${colors.white};
  min-height: 70dvh;

  h1, h2 {
    font-size: ${typography.sizing.h4};
    white-space: normal;
    margin: 0 0 ${sizes.spacing.md}px;
  }

  p {
    margin: 0 0 ${sizes.spacing.md}px;
  }

  a {
    color: ${colors.white};
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    ${effects.focus}
  }
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${sizes.spacing.sm}px;
`;

const RetryButton = styled.button`
  font-family: ${typography.font.nav};
  font-size: ${typography.sizing.link};
  color: ${colors.white};
  background: ${colors.actionBackground};
  border: 0;
  min-height: 44px;
  padding: ${sizes.spacing.xs}px ${sizes.spacing.md}px;
  cursor: pointer;
  ${effects.focus}
`;

type RouteErrorStateProps = {
  id: string;
  title: string;
  headingAs?: "h1" | "h2";
  message: string;
  onRetry?: () => void;
  isAlert?: boolean;
  showPortfolioLink?: boolean;
};

/** Shared friendly error and empty state with retry and fallback navigation. */
const RouteErrorState = ({
  id,
  title,
  headingAs = "h1",
  message,
  onRetry,
  isAlert = true,
  showPortfolioLink = false,
}: RouteErrorStateProps) => (
  <Status aria-labelledby={id}>
    <H1 as={headingAs} id={id} tabIndex={-1}>
      {title}
    </H1>
    <Paragraph role={isAlert ? "alert" : "status"}>{message}</Paragraph>
    <Actions>
      {onRetry && (
        <RetryButton type="button" onClick={onRetry}>
          Try again
        </RetryButton>
      )}
      {showPortfolioLink && <Link to="/portfolio">Back to Portfolio</Link>}
      <a
        href={config.linkedInUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        Connect on LinkedIn
      </a>
    </Actions>
  </Status>
);

export default RouteErrorState;

export type { RouteErrorStateProps };
