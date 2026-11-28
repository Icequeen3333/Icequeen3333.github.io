import React, { ReactNode, PropsWithChildren } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Heading from '@theme/Heading';
import OriginalDocCard from '@theme-original/DocCard';
import styles from './styles.module.css';

type cardItem = {
    customProps: React.ComponentPropsWithRef<"img">;
    description: string; 
    href: string;
    label: string;
}

// // Project card with a photo thumbnail. A project opts in by setting
// // `sidebar_custom_props.image` in its front matter; anything without one
// // falls back to Docusaurus's standard card.
// function ProjectCard({customProps, description, href, label}: cardItem) {
//   const {image, imageFit, imagePosition} = customProps;
//   const src = useBaseUrl(image);


//   return (
//     <Link href={href} className={clsx('card', styles.card)}>
//       <div className={clsx(styles.thumb, imageFit === 'contain' && styles.contain)}>
//         <img
//           src={src}
//           alt=""
//           loading="lazy"
//           style={imagePosition ? {objectPosition: imagePosition} : undefined}
//         />
//       </div>
//       <div className={styles.body}>
//         <Heading as="h2" className={styles.title} title={label}>
//           {label}
//         </Heading>
//         {description && <p className={styles.description}>{description}</p>}
//       </div>
//     </Link>
//   );
// }

// export default function DocCard(props:cardItem) {
//   if (props.customProps?.image) {
//     return <ProjectCard {...props} />;
//   }
//   return <OriginalDocCard {...props} />;
// }