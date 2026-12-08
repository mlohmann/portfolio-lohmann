import styled from "styled-components";

import { Paragraph } from "@/components/Typography";
import { animation, colors, typography } from "@/style";

/** External article link styling used in the press listing. */
const PressLink = styled.a`
  font-family: ${typography.font.body};
  font-size: ${typography.sizing.h5};
  color: ${colors.textHighlight};
  margin-top: -2px;
  margin-bottom: -2px;

  &:visited {
    color: ${colors.textHighlight};
  }
`;

// Keep entering titles inside their own article when scrolling in either direction.
const CoverageItem = styled.div`
  overflow: clip;
  overflow-clip-margin: 6px;
`;

const SourceCredit = styled(Paragraph)`
  @media screen and (prefers-reduced-motion: no-preference) {
    .is-visible.fadeInUpMedium & {
      animation: fadeIn ${animation.fast} backwards;
      animation-delay: calc(var(--entrance-delay) + var(--stagger-delay, 0s) + var(--entrance-duration));
    }
  }
`;

export { CoverageItem, PressLink, SourceCredit };
