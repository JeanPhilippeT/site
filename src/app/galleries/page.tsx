import Link from "next/link";
import Image from "next/image";
import heading from "../page-heading.module.css";
import CollectionsHeader from "./collections-header";
import styles from "./collections.module.css";

const collections = [
  { slug: "editions", image: "majorelle-collections.webp", label: "Découvrir les éditions", width: 427 },
  { slug: "signatures", image: "black-swan-signatures.webp", label: "Découvrir les signatures", width: 429 },
  { slug: "couture", image: "caftan-satin-brode-couture.webp", label: "Découvrir la couture", width: 428 },
];

export default function AllGalleriesPage() {
  return (
    <>
      <CollectionsHeader />
      <main className={styles.page}>
        <div className={styles.content}>
          <h1 className={`${heading.title} ${styles.title}`}>Collections</h1>
          <div className={styles.grid}>
            {collections.map(({ slug, image, label, width }) => (
              <Link key={slug} href={`/galleries/${slug}`} className={styles.card}>
                <Image
                  src={`/images/galleries/overview/${image}`}
                  alt=""
                  width={width}
                  height={548}
                  unoptimized
                  className={styles.cover}
                />
                <span className={styles.caption}>
                  <span className={styles.label}>{label} <span aria-hidden="true">→</span></span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
