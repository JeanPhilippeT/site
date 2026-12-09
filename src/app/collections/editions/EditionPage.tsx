import Link from "next/link";
import heading from "../../page-heading.module.css";
import styles from "../../galleries/[gallery]/gallery.module.css";

export default function EditionPage({ title }: { title: string }) {
  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <Link href="/galleries/editions" className={styles.navigation}>
          <span aria-hidden="true">←</span> Retour aux éditions
        </Link>
        <h1 className={`${heading.title} ${styles.title}`}>{title}</h1>
      </div>
    </main>
  );
}
