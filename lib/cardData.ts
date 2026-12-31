import Rocket from "@/images/rocket.svg";
import Dinnosaur from "@/images/dinnosaur.svg";
import Contact from "@/images/contact.svg";
import Joker from "@/images/joker.svg";
import FeaturedProject from "@/components/featuredProjects";
import FeaturedAbout from "@/components/featuredAbout";
import FeaturedOS from "@/components/featuredOtherSide";
import FeaturedContact from "@/components/featuredContact";
import React, { ReactNode } from "react";

export type CardsProps = {
  id: string;
  label: string;
  pages: ({ item }: { item: CardsProps }) => React.JSX.Element;
  icon: (props: any) => ReactNode | Promise<ReactNode>;
  panelLine: string;
  description: string;
};

export const CARDS: CardsProps[] = [
  {
    id: "projects",
    label: "Projects",
    pages: FeaturedProject,
    icon: Rocket,
    panelLine: "Quests completed",
    description:
      "A selection of apps, sites and experiments. Each one started with a problem, and here is what I made to solve it.",
  },
  {
    id: "about",
    label: "About",
    panelLine: "Meet the player",
    pages: FeaturedAbout,
    icon: Dinnosaur,
    description:
      "I build fast, polished interfaces with React and Next.js, and I teach creative people how to use AI and animation in their own work.",
  },
  {
    id: "other-side",
    label: "The Other Side",
    pages: FeaturedOS,
    icon: Joker,
    panelLine: "Animation and creative work",
    description:
      "When I am not writing code, I am storyboarding, animating and telling stories. This is where that work lives.",
  },
  {
    id: "contact",
    label: "Contact",
    panelLine: "Start a new game",
    pages: FeaturedContact,
    description:
      "Want to build something together? Press start and send me a message.",
    icon: Contact,
  },
];
