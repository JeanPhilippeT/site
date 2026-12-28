import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSubCollectionBySlug } from "../../../../data/collections";
import CollectionsHeader from "../../collections-header";
import styles from "../signatures.module.css";

export function generateStaticParams() {
  return ["dancing-silk", "black-swan"].map((subcollection) => ({ subcollection }));
}

export default function SignatureDetailPage({ params }: { params: { subcollection: string } }) {
  const piece = getSubCollectionBySlug("signatures", params.subcollection);
  if (!piece) notFound();

  return (
    <>
      <CollectionsHeader />
      <main className={styles.page}>
        <div className={styles.content}>
          <Link href="/galleries/signatures" className={styles.back}>← Signatures</Link>
          <div className={styles.detailIntro}>
            <p className={styles.eyebrow}>Signature de la Maison</p>
            <h1>{piece.name}</h1>
            <p>{piece.description}</p>
          </div>
          <div className={styles.detailGrid}>
            {piece.images.map((src, index) => (
              <div className={styles.detailMedia} key={src}>
                <Image
                  src={src}
                  alt={`${piece.name}, vue ${index + 1}`}
                  width={1122}
                  height={1402}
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
