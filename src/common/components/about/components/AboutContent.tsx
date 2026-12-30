import { DATA_SOURCES, SOURCE_CODE_URL } from "@/common/constants";
import { useTexts } from "@/common/hooks/useTexts";
import { getContacts } from "@/common/utils/getContacts";

import { aboutColumnStyle, aboutScrollAreaStyle, aboutTitleStyle } from "../styles";
import { ABOUT_TEXTS } from "../texts";

import { AboutLink } from "./AboutLink";
import { AboutSection } from "./AboutSection";

export function AboutContent() {
  const { title, sections, sources, contacts } = useTexts(ABOUT_TEXTS);

  const sourceItems = DATA_SOURCES.map(({ name, url, license }) => (
    <>
      <AboutLink name={name} url={url} />
      {license && (
        <>
          {" "}
          ({sources.license} <AboutLink {...license} />)
        </>
      )}
    </>
  ));
  const contactItems = getContacts().map((contact) => <AboutLink {...contact} />);

  return (
    <main className={aboutScrollAreaStyle}>
      <div className={aboutColumnStyle}>
        <h2 className={aboutTitleStyle}>{title}</h2>
        {sections.map((section) => (
          <AboutSection key={section.title} {...section} />
        ))}
        <AboutSection title={sources.title} items={[...sourceItems, ...sources.notes]} />
        <AboutSection
          title={contacts.title}
          items={[<AboutLink name={contacts.sourceCode} url={SOURCE_CODE_URL} />, ...contactItems]}
        />
      </div>
    </main>
  );
}
