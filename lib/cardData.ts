import Rocket from "@/images/rocket.svg";
import Dinnosaur from "@/images/dinnosaur.svg";
import Contact from "@/images/contact.svg";
import Joker from "@/images/joker.svg";
import FeaturedProject from "@/components/featuredProjects";
import FeaturedAbout from "@/components/featuredAbout";
import FeaturedOS from "@/components/featuredOtherSide";
import FeaturedContact from "@/components/featuredContact";

export const CARDS = [
  {
    id: "projects",
    label: "Projects",
    pages: FeaturedProject,
    icon: Rocket,
  },
  { id: "about", label: "About", pages: FeaturedAbout, icon: Dinnosaur },
  {
    id: "other-side",
    label: "The Other Side",
    pages: FeaturedOS,
    icon: Joker,
  },
  { id: "contact", label: "Contact", pages: FeaturedContact, icon: Contact },
];
