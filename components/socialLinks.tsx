import Image from "next/image";
const imageLinks = [
  {
    link: "cv-Icon.png",
    alt: "cv-Icon",
    url: "#",
  },
  {
    link: "facebook.png",
    alt: "facebook",
    url: "https://flow.google.com/project/1823468b-7452-4366-acf6-dbeff150e4ab",
  },
  {
    link: "link-symbol.png",
    alt: "link-symbol",
    url: "#",
  },
  {
    link: "twitterx.png",
    alt: "twitterx",
    url: "#",
  },
];
const SocialLinks = ({
  theme,
  onToggle,
}: {
  theme: string | undefined;
  onToggle: () => void;
}) => {
  return (
    <div className="flex gap-2 pointer-events-auto cursor-pointer! mt-2 z-50">
      {imageLinks.map((link) => (
        <a
          key={link.alt}
          href={link.url}
          target="_blank"
          rel="noreferrer noopener"
          className="cursor-pointer"
        >
          <Image
            src={`/images/${link.link}`}
            alt={link.alt}
            width={18}
            height={18}
            loading="eager"
            className={`${theme === "dark" ? "invert" : ""} brightness-0 hover:scale-105  hover:rotate-360 transition-all ease-in-out`}
          />
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;
