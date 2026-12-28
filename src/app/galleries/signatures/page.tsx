import Image from "next/image";
import Link from "next/link";
import CollectionsHeader from "../collections-header";
import heading from "../../page-heading.module.css";
import styles from "./signatures.module.css";

const pieces = [
  {
    name: "Dancing Silk",
    subtitle: "La mousseline en mouvement",
    image: "/images/galleries/overview/dancing-silk-page-collection-signatures.webp",
    alt: "Robe Dancing Silk rose poudré en mouvement",
    href: "/galleries/signatures/dancing-silk",
    width: 1122,
    height: 1402,
  },
  {
    name: "Black Swan",
    subtitle: "L’éclat du noir",
    image: "/images/galleries/diffusion/black-swan/caftan-couture-sequins-black-swan-5.webp",
    alt: "Silhouette Black Swan en paillettes noires",
    href: "/galleries/signatures/black-swan",
    width: 900,
    height: 1200,
  },
];

export default function SignaturesPage() {
  return (
    <>
      <CollectionsHeader />
      <main className={styles.page}>
        <div className={styles.content}>
          <Link href="/galleries" className={styles.back}>← Collections</Link>
          <div className={styles.intro}>
            <h1 className={`${heading.title} ${styles.title}`}>Signatures</h1>
            <p>Des silhouettes qui expriment la coupe, le mouvement et la liberté de la Maison.</p>
          </div>
          <div className={styles.grid}>
            {pieces.map((piece) => (
              <Link className={styles.card} href={piece.href} key={piece.name}>
                <div className={styles.media}>
                  <Image
                    src={piece.image}
                    alt={piece.alt}
                    width={piece.width}
                    height={piece.height}
                    className={styles.image}
                    sizes="(max-width: 767px) 90vw, 42vw"
                  />
                </div>
                <div className={styles.caption}>
                  <div>
                    <h2>{piece.name}</h2>
                    <p>{piece.subtitle}</p>
                  </div>
                  <span aria-hidden="true">↗</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
