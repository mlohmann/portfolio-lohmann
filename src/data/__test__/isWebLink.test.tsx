import { expect, it } from "vitest";

import { isWebLink } from "../isWebLink";

it("accepts absolute HTTP and HTTPS destinations from CMS records", () => {
  expect(isWebLink("https://example.org/work")).toBe(true);
  expect(isWebLink("http://example.org/legacy")).toBe(true);
  for (const value of [null, "", "/relative", "//example.org", "file:///example", "javascript:", "data:"]) {
    expect(isWebLink(value)).toBe(false);
  }
});
