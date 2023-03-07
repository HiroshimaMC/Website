export type FooterSection = {
  title: string;
  links: FooterLink[];
};

export type FooterLink = {
  name: string;
  href: string;
};

export type FooterSectionProps = {
  section: FooterSection;
};