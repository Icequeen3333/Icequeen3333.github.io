import type { ReactNode } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import HomepageFeatures from "@site/src/components/HomepageFeatures";
import Heading from "@theme/Heading";

import styles from "./index.module.css";

function HomepageHeader() {
  return (
    <header className={clsx("hero hero--primary", styles.heroBanner)}>
      <div className="container">
        <p className="hero__subtitle">This is</p>
        <Heading as="h1" className="hero__title">
          Alex Chrostowski
        </Heading>
        <p className="hero__subtitle">
          Mechanical Engineering and Economics Student
        </p>
      </div>
    </header>
  );
}

function PersonalDescription() {
  return (
    <section className={styles.about}>
      <div className="container">
        <div className={`row ${styles.row}`}>
          <div className="col col--4">
            <div className="headshot">
              <img
                src="/img/headshot.jpg"
                alt="Headshot"
                loading="lazy"
                width="300"
              />
            </div>
          </div>

          <div className="col col--6">
            <div className="description">
              <Heading as="h3" className="title">
                Hi! I'm Alex, a sophomore at Purdue.
              </Heading>
              <p>
                I've been concentrating my work in robotics and control theory
                for the last year.
              </p>
              <p>
                Fun fact: I have senior standing (120 credits), and will be studying abroad while graduating within 4 years!
              </p>
              <p>
                I am very involved on campus, being a dedicated member of two technical organizations, an honor society, research, and two other organizations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title={`Alex Chrostowski`}
      description="Mechanical Engineering and Economics Student"
    >
      <HomepageHeader />
      <main>
        <PersonalDescription />
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
