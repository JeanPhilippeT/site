import Image from "next/image";
import Link from "next/link";
import CollectionsHeader from "../collections-header";
import { getGalleryBySlug } from "../../../data/collections";
import heading from "../../page-heading.module.css";
import styles from "./couture.module.css";

const subtitles: Record<string, string> = {
  "kaftan-ocean": "La lumière en mouvement",
  "bold-shadow": "Noir et bleu en transparence",
  "queen-of-satin": "Satin bleu nuit et broderie",
  "reflet-dor": "La soie et l’or",
  "silvery-night": "Éclats d’une nuit argentée",
};

export default function CouturePage() {
  const pieces = getGalleryBySlug("couture")!.subCollections;

  return (
    <>
      <CollectionsHeader />
      <main className={styles.page}>
        <div className={styles.content}>
          <Link href="/galleries" className={styles.back}>← Collections</Link>
          <div className={styles.intro}>
            <h1 className={`${heading.title} ${styles.title}`}>Couture</h1>
            <p>Des créations singulières où les matières, la coupe et les savoir-faire dialoguent entre Marrakech et Paris.</p>
          </div>
          <div className={styles.grid}>
            {pieces.map((piece, index) => (
              <Link className={`${styles.card} ${index === 0 ? styles.featured : ""}`} href={`/galleries/couture/${piece.slug}`} key={piece.id}>
                <div className={styles.media}>
                  <Image
                    src={piece.mainImage}
                    alt={piece.name}
                    width={index === 0 ? 941 : 1200}
                    height={index === 0 ? 1672 : 1600}
                    className={styles.image}
                    sizes={index === 0 ? "(max-width: 767px) 90vw, 43vw" : "(max-width: 767px) 90vw, 42vw"}
                    priority={index === 0}
                  />
                </div>
                <div className={styles.caption}>
                  <div>
                    <h2>{piece.name}</h2>
                    <p>{subtitles[piece.slug]}</p>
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
