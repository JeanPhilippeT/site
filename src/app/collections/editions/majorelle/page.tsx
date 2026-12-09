import Image from "next/image";
import styles from "../../../galleries/[gallery]/gallery.module.css";
import EditionPage from "../EditionPage";

export default function MajorellePage() {
  return (
    <EditionPage title="Tunique Majorelle">
      <Image
        src="/images/galleries/overview/majorelle-collections.webp"
        alt="Tunique Majorelle en satin bleu imprimé"
        width={1200}
        height={1500}
        sizes="(min-width: 768px) 430px, 85vw"
        className={styles.editionImage}
        priority
      />
    </EditionPage>
  );
}
