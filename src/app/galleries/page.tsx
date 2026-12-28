import Link from "next/link";
import Image from "next/image";
import heading from "../page-heading.module.css";
import CollectionsHeader from "./collections-header";
import styles from "./collections.module.css";

const collections = [
  { slug: "editions", image: "majorelle-page-collection-editions.webp", label: "Découvrir les éditions", alt: "Tunique Majorelle bleue", width: 1024, height: 1536 },
  { slug: "signatures", image: "dancing-silk-page-collection-signatures.webp", label: "Découvrir les signatures", alt: "Robe Dancing Silk en mousseline rose", width: 1122, height: 1402 },
  { slug: "couture", image: "caftan-ocean-page-collections-couture.webp", label: "Découvrir la couture", alt: "Kaftan Océan en lamé argenté", width: 941, height: 1672 },
];

export default function AllGalleriesPage() {
  return (
    <>
      <CollectionsHeader />
      <main className={styles.page}>
        <div className={styles.content}>
          <h1 className={`${heading.title} ${styles.title}`}>Collections</h1>
          <div className={styles.grid}>
            {collections.map(({ slug, image, label, alt, width, height }) => (
              <Link key={slug} href={`/galleries/${slug}`} className={styles.card}>
                <div className={styles.media}>
                  <Image
                    src={`/images/galleries/overview/${image}`}
                    alt={alt}
                    width={width}
                    height={height}
                    className={styles.cover}
                  />
                </div>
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
