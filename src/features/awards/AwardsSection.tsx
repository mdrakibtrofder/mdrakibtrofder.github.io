import { Trophy } from "lucide-react";
import LogoBox from "@/components/common/LogoBox";
import Section from "@/components/common/Section";
import { Timeline, TimelineItem } from "@/components/common/Timeline";
import { awards } from "@/data";

const AwardsSection = () => (
  <Section
    id="awards"
    eyebrow="Background"
    title="Awards and prizes"
    description="Recognition from hackathons, debates, quizzes, olympiads and reading programs."
  >
    <Timeline>
      {awards.map((a) => (
        <TimelineItem key={a.title}>
          <article className="surface flex items-start gap-4 p-5">
            <LogoBox src={a.logo} alt={a.issuer ? `${a.issuer} logo` : ""} fallbackIcon={Trophy} />
            <div className="min-w-0">
              <h3 className="font-semibold leading-snug">{a.title}</h3>
              {a.issuer && <p className="text-sm text-muted-foreground">Issued by {a.issuer}</p>}
              <p className="mt-1 text-sm tabular-nums text-muted-foreground">{a.date}</p>
            </div>
          </article>
        </TimelineItem>
      ))}
    </Timeline>
  </Section>
);

export default AwardsSection;
