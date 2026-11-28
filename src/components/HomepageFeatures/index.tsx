import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Projects',
    description: (
      <>
      <p>
        My <a href="projects/Project List">personal projects</a> mostly lie with combining mechanical and software together. 
      </p>
      <p>
        A lot of my cad work is small projects done for clubs or friends. I have learned good CAD practices through <a href="projects/Purdue Solar Racing">PSR</a> (thank you Jared!) and through my other organizational members.
      </p>
      </>
    ),
  },
  {
    title: 'Engineering',
    description: (
      <>
        <p>
          I am heavily involved in systems engineering and project management, even for non technical positions like <a href="projects/Purdue Lunabotics">Business Operations Lead</a>.
        </p>
        <p>
          I try to reach out of my intended role a lot, doing as much as I can for a given project. That doesn't mean I don't do my actual work though!
        </p>
      </>
    ),
  },
  
];

function Feature({title, description}: FeatureItem) {
  return (
    <div className={clsx('col col--6')}>
      <div className="text--center">
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
