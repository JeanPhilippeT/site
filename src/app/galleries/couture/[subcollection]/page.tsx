import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGalleryBySlug, getSubCollectionBySlug } from "../../../../data/collections";
import CollectionsHeader from "../../collections-header";
import styles from "../couture.module.css";

export function generateStaticParams() {
  return getGalleryBySlug("couture")!.subCollections.map((piece) => ({ subcollection: piece.slug }));
}

export default function CoutureDetailPage({ params }: { params: { subcollection: string } }) {
  const piece = getSubCollectionBySlug("couture", params.subcollection);
  if (!piece) notFound();

  return (
    <>
      <CollectionsHeader />
      <main className={styles.page}>
        <div className={styles.content}>
          <Link href="/galleries/couture" className={styles.back}>← Couture</Link>
          <div className={styles.detailIntro}>
            <p className={styles.eyebrow}>Création Couture</p>
            <h1>{piece.name}</h1>
            <p>{piece.description}</p>
          </div>
          <div className={styles.detailGrid}>
            {piece.images.map((src, index) => (
              <div className={styles.detailMedia} key={src}>
                <Image
                  src={src}
                  alt={`${piece.name}, vue ${index + 1}`}
                  width={1200}
                  height={1600}
                  className={styles.image}
                  sizes="(max-width: 767px) 90vw, 42vw"
                  priority={index === 0}
                />
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
