import { isWebLink } from "@/data/isWebLink";
import { imagePresentation } from "@/data/imagePresentation";
import { imageUrl } from "@/data/images";
import config from "@/data/config";
import { AnimatedOnScroll, Row, Column, AdditionalInfo } from "@/components";
import ClientsWrapper from "./ClientsWrapper";
import ClientWrapper from "./ClientWrapper";

/** Client display data, including the logo's accessible text alternative. */
type ClientsType = {
  url: string;
  image: string;
  alt: string;
};

type ClientsProps = {
  items: ClientsType[];
};

/** Renders linked client logos with their text alternatives. */
const Clients = ({ items }: ClientsProps) => (
  <Row>
    <Column $largeDesktop={2}>
      <AnimatedOnScroll animationIn="fadeIn">
        <AdditionalInfo as="h2">Past Clients</AdditionalInfo>
      </AnimatedOnScroll>
    </Column>
    <Column $largeDesktop={9}>
      <ClientsWrapper>
        {items.map(({ url, image, alt }: ClientsType) => {
          return (
            <ClientWrapper
              key={alt || image}
              $desktop="6-12"
              $largeDesktop="3-9"
            >
              <AnimatedOnScroll animationIn="fadeInUpMedium">
                {isWebLink(url) ? (
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    <img
                      {...imagePresentation(
                        imageUrl(image, config.logosPath),
                      )}
                      loading="lazy"
                      src={imageUrl(image, config.logosPath)}
                      alt={alt}
                    />
                  </a>
                ) : (
                  <img
                    {...imagePresentation(imageUrl(image, config.logosPath))}
                    loading="lazy"
                    src={imageUrl(image, config.logosPath)}
                    alt={alt}
                  />
                )}
              </AnimatedOnScroll>
            </ClientWrapper>
          );
        })}
      </ClientsWrapper>
    </Column>

    <Column $largeDesktop={1}></Column>
  </Row>
);

export default Clients;

export type { ClientsType };
