import React from "react";
import clsx from "clsx";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import useBaseUrl from "@docusaurus/useBaseUrl";
import styles from "./index.module.css";
import Box from "@mui/material/Box";

const TEAM_PHOTO = "/img/team_photo.jpg";

const TEAM = [
  { name: "Dr Rebecca Vos", url: "https://www.salford.ac.uk/our-staff/rebecca-vos", x: 10,  w: 14, y: 30  },
  { name: "Prof Trevor Cox", url: "https://www.salford.ac.uk/our-staff/trevor-cox", x: 24, w: 14, y: 19  },
  { name: "Prof Michael Akeroyd", url: "https://www.nottingham.ac.uk/medicine/people/michael.akeroyd",  x: 34, w: 9, y: 32  },
  { name: "Prof Jon Barker", url: "https://www.sheffield.ac.uk/dcs/people/academic/jon-barker", x: 41, w: 12,  y: 23  },
  { name: "Dr William Whitmer", url: "https://www.nottingham.ac.uk/medicine/people/bill.whitmer" , x: 49, w: 16, y: 27 },
  { name: "Dr Gerardo Roa-Dabike", url: "https://sheffield.ac.uk/cs/people/research-staff/gerardo-roa-dabike",  x: 55, w: 11, y: 27  },
  { name: "Prof Alinka Greasley", url: "https://ahc.leeds.ac.uk/music/staff/286/dr-alinka-greasley" , x: 60, w: 13 ,  y: 32},
  { name: "Dr Scott Bannister", url: "https://research.manchester.ac.uk/en/persons/scott-bannister/",  x: 67, w: 11 ,  y: 28  },
  { name: "Dr Simone Graetzer", url: "https://www.salford.ac.uk/our-staff/simone-graetzer",  x: 76, w: 11, y: 35  },
  { name: "Dr Bruno Fazenda", url: "https://www.salford.ac.uk/our-staff/bruno-fazenda",  x: 90, w: 13, y: 32 }
];

function TeamPhoto() {
  const { siteConfig } = useDocusaurusContext();
  const photoUrl = useBaseUrl(TEAM_PHOTO);
  const [active, setActive] = React.useState(null);
  const person = active !== null ? TEAM[active] : null;

  return (
      <>
        <header
            className={clsx("hero hero--primary", styles.heroBanner)}
            style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${photoUrl})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              minHeight: "65vh",
              display: "flex",
              alignItems: "flex-start",
              paddingTop: "1rem",
              position: "relative",
              overflow: "hidden",
            }}
        >
          {/* Spotlight: clear oval, everything around it darkened */}
          <div
              aria-hidden="true"
              style={{
                position: "absolute",
                top: person ? `${person.y}%` : "30%",
                bottom: "-10%",
                left: person ? `${person.x - person.w / 2}%` : "50%",
                width: person ? `${person.w}%` : "0%",
                borderRadius: "50% 50% 0 0",
                boxShadow: "0 0 0 200vmax rgba(0,0,0,0.55)",
                opacity: person ? 1 : 0,
                transition: "left 0.25s, width 0.25s, top 0.25s, opacity 0.25s",
                pointerEvents: "none",
                zIndex: 1,
              }}
          />
          <div className="container" style={{ position: "relative", zIndex: 2 }}>
            <h1 className="hero__title">{siteConfig.title}</h1>
            <p className="hero__subtitle">{siteConfig.tagline}</p>
          </div>
        </header>

        <p
            style={{
              textAlign: "center",
              fontSize: "0.9rem",
              margin: "0.75rem 1.5rem 0",
            }}
        >
          <b>Left to right: </b>
          {TEAM.map((p, i) => (
              <React.Fragment key={p.name}>
                <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setActive(i)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(i)}
                    onBlur={() => setActive(null)}

                >
                  {p.name}
                </a>
                {i < TEAM.length - 1 ? ", " : "."}
              </React.Fragment>
          ))}
        </p>
      </>
  );
}

function TeamCaption() {
  return (
      <p
          style={{
            textAlign: "center",
            fontSize: "0.9rem",
            color: "var(--ifm-color-primary-darkest)",
            fontWeight: 600,
            margin: "0.75rem 1.5rem 0",
          }}
      >
        <b>Left to right: </b>
        {TEAM.map((person, i) => (
            <React.Fragment key={person.name}>
              {person.url ? (
                  <a href={person.url} target="_blank" rel="noopener noreferrer">
                    <b>{person.name}</b>
                  </a>
              ) : (
                  person.name
              )}
              {i < TEAM.length - 1 ? ", " : "."}
            </React.Fragment>
        ))}
      </p>
  );
}

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  const photoUrl = useBaseUrl(TEAM_PHOTO);
  return (
    <header
        className={clsx("hero hero--primary", styles.heroBanner)}
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(${photoUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "65vh",
          display: "flex",
          alignItems: "flex-start",
          paddingTop: "1rem",
        }}
    >
      <div className="container">
        <h1 className="hero__title"> {siteConfig.title} </h1>{" "}
        <p className="hero__subtitle"> {siteConfig.tagline} </p>{" "}
        {/*Quick links:*/}
        {/*<div className={styles.buttons}>*/}
        {/*  <Link className="button button--secondary button--lg" to="./docs/clip2/intro" style={{margin: "10px"}}>*/}
        {/*    CLIP2 Challenge{" "}*/}
        {/*  </Link>{" "}*/}
        {/*  <Link*/}
        {/*      className="button button--secondary button--lg" to="./docs/camerata/intro" style={{margin: "10px"}}>*/}
        {/*    Camerata Research Concert{" "}*/}
        {/*  </Link>{" "}*/}
        {/*</div>{" "}*/}
      </div>{" "}
    </header>
  );
}

function ArchiveNotice() {
  return (
      <div className="alert alert--success" role="note" style={{ marginBottom: "2rem" }}>
        <b>EPSRC Funding for the Cadenza project has now ended.</b> <br /> This website is kept as an archive of
        the Cadenza challenge descriptions, rules, data and results. The
        challenges are no longer running and submissions are closed.<br />

        The team are working to continue to improve music for those with hearing loss through new projects.
          <br />
          <Link to="/blog/project-ended">Read our farewell message →</Link>
      </div>

  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={`Hello from ${siteConfig.title}`}
      description="Description will go into a meta tag in <head />"
    >
      {/*<HomepageHeader />*/}
      {/*<TeamCaption />*/}
      <TeamPhoto />
      <main>
        <div>
          <Box sx={{ py: 6, px: 6 }}>
            <ArchiveNotice />

            <p>
              <b>
                How can we process and remix music so it sounds best for those
                with a hearing loss? The Cadenza project set out to define what
                music personalised for someone with a hearing loss should sound
                like, using the latest in machine learning to create improved
                listening experiences.
              </b>
            </p>

            <p>
              This was done by running a series of open signal processing
              challenges, in which competitors were asked to personalise and
              enhance music through processing and/or remixing.
            </p>

            <blockquote>
              “Running competitions is a great approach, because it will grow a
              new research community devoted to making music more accessible to
              all. Machine learning has revolutionised audio research, but too
              often it doesn't consider the diversity of listeners.”
              <p />
              <i>Professor Trevor Cox, The University of Salford</i>
            </blockquote>

            <p>
              People with a hearing loss can experience problems when listening
              to music. 430 million people in the world have a disabling hearing
              loss, and this number is increasing as the population ages. Poor
              hearing makes music harder to appreciate: picking out lyrics or
              melody lines is more difficult, and music becomes duller as high
              frequencies disappear. This reduces the enjoyment of music and can
              lead to disengagement from listening and music-making, reducing the
              health and well-being benefits we otherwise get from music. Hearing
              aids often work poorly for music because they're optimised for
              speech. As well as improvements to hearing aids, the project looked
              at other opportunities, such as improving music from consumer
              devices and from mixing desks at live venues.
            </p>

            <p>
              The project was run by the Universities of Salford, Sheffield, Leeds
              and Nottingham and funded by the Engineering and Physical Sciences
              Research Council (EPSRC). Industrial partners were BBC R&amp;D
              and Logitech, with user engagement via the Royal National
              Institute for Deaf People (RNID) and additional academic input from
              Oldenburg University.
            </p>

            <p>
              Thank you to everyone who took part in the challenges. Past
              discussions remain available in our{" "}
              <a href="https://groups.google.com/g/cadenza-challenge">
                Google group
              </a>
              .
            </p>
          </Box>
        </div>
      </main>{" "}
    </Layout>
  );
}
