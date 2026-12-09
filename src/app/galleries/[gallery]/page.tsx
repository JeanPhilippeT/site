import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { galleries, getGalleryBySlug } from "../../../data/collections";
import heading from "../../page-heading.module.css";
import styles from "./gallery.module.css";

const editionGalleries = [
  { slug: "zellige", title: "Top Zellige" },
  { slug: "medina", title: "Tunique Médina" },
  { slug: "musicienne-amazigh", title: "Tunique Musicienne Amazigh" },
];

export default function GalleryPage({ params }: { params: { gallery: string } }) {
  const gallery = getGalleryBySlug(params.gallery);

  if (!gallery) notFound();

  const isCouture = gallery.slug === "couture";

  return (
    <main className={styles.page}>
      <div className={styles.content}>
        {!isCouture && (
          <Link href="/galleries" className={styles.navigation}>
            <span aria-hidden="true">←</span> Toutes les collections
          </Link>
        )}
        <h1 className={`${heading.title} ${styles.title}`}>{gallery.name}</h1>
        <p className={styles.intro}>{gallery.description}</p>

        {gallery.slug === "editions" && (
          <Image
            src="/images/accueil/image-caftan-noir-page1.png"
            alt="Caftan noir JeanPhilippe Tourigny"
            width={1536}
            height={1024}
            sizes="(min-width: 768px) 430px, 85vw"
            className={styles.editionImage}
            priority
          />
        )}

        {gallery.slug === "editions" && (
          <nav className={styles.related} aria-label="Galeries Éditions">
            <Link href="/collections/editions/majorelle" className={styles.editionCard}>
              <Image
                src="/images/galleries/overview/majorelle-collections.webp"
                alt=""
                width={1200}
                height={1500}
                sizes="(min-width: 768px) 240px, 85vw"
                className={styles.editionImage}
              />
              <span className={styles.navigation}>Tunique Majorelle <span aria-hidden="true">→</span></span>
            </Link>
            {editionGalleries.map(({ slug, title }) => (
              <Link key={slug} href={`/collections/editions/${slug}`} className={styles.navigation}>
                {title} <span aria-hidden="true">→</span>
              </Link>
            ))}
          </nav>
        )}

        {gallery.subCollections.length > 0 && (
          <ul className={styles.grid}>
            {gallery.subCollections.map((collection) => (
              <li key={collection.id}>
                <Link href={`/galleries/${gallery.slug}/${collection.slug}`} className={styles.card}>
                  <Image
                    src={collection.mainImage}
                    alt=""
                    width={428}
                    height={548}
                    sizes="(min-width: 1024px) 28vw, (min-width: 640px) 44vw, 90vw"
                  />
                  <h2>{collection.name}</h2>
                  <p>{collection.description}</p>
                  <span className={styles.navigation} aria-hidden="true">Découvrir →</span>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {isCouture ? (
          <nav className={styles.coutureLinks} aria-label="Poursuivre la visite">
            <Link href="/sur-mesure" className={styles.navigation}>
              Imaginer votre création sur mesure <span aria-hidden="true">→</span>
            </Link>
            <Link href="/galleries" className={styles.navigation}>
              <span aria-hidden="true">←</span> Retour vers toutes les collections
            </Link>
          </nav>
        ) : (
          <nav className={styles.related} aria-label="Autres galeries">
            <h2>Découvrir aussi</h2>
            {galleries.filter((item) => item.id !== gallery.id).map((item) => (
              <Link key={item.id} href={`/galleries/${item.slug}`} className={styles.navigation}>
                {item.name} <span aria-hidden="true">→</span>
              </Link>
            ))}
          </nav>
        )}
      </div>
    </main>
  );
}
