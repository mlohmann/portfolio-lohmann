import styled from "styled-components";

import { sizes } from "@/style";
import BreakpointWidths from "./BreakpointWidths";

/** Page-level container reserving vertical space for the fixed site footer. */
const ContentWrapper = styled(BreakpointWidths)`
  position: relative;
  margin: auto;
  min-height: 100dvh;
  width: 100%;
  padding-top: ${sizes.contentTop}px;
  padding-bottom: ${sizes.footer}px;
`;

export default ContentWrapper;
