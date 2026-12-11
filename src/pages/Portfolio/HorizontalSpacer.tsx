import styled from "styled-components";

import { colors } from "@/style";

/** Decorative horizontal rule used to balance portfolio preview layouts. */
const HorizontalSpacer = styled.div.attrs({ "aria-hidden": true })`
  background: ${colors.white};
  width: 100%;
  height: 2px;
  position: relative;
  top: 2px;

  @media screen and (prefers-reduced-motion: no-preference) {
    opacity: 0;

    [data-title-settled="true"] & {
      opacity: 1;
      animation: fadeInScaleX 0.5s backwards;
    }

    /* The title appears immediately when viewport observation is unavailable. */
    [data-title-settled="false"]:has(.entrance-immediate) & {
      opacity: 1;
    }
  }
`;
export default HorizontalSpacer;
