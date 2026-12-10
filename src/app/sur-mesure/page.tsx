import Image from "next/image";
import Link from "next/link";
import heading from "../page-heading.module.css";
import styles from "../editorial.module.css";
import couture from "./couture.module.css";

export default function SurMesurePage() {
  return (
    <main className={styles.page}>
      <div className={`${styles.content} ${couture.content}`}>
        <section className={styles.split} aria-labelledby="atelier-title">
          <div>
            <h1 id="atelier-title" className={`${heading.title} ${styles.title} !mb-1`}>L’Atelier</h1>
            <h2 className={styles.subtitle}>Création sur mesure</h2>
            <p className={styles.copy}>
              Une occasion, une silhouette, une envie de matière.<br />
              Le projet prend forme à partir d’un premier échange.
            </p>
            <Link href="/contact" className={styles.link}>Parlons de votre projet <span aria-hidden="true">→</span></Link>
          </div>
          <Image src="/images/galleries/overview/couture.jpg" alt="Caftan bleu nuit brodé d’or" width={428} height={548} sizes="(min-width: 768px) 37vw, 85vw" />
        </section>

        <section aria-labelledby="geste-couture" className={`${couture.couture} mt-16 grid items-start gap-6`}>
          <Image src="/images/la-maison/jp-stockman-ciseau.webp" alt="JeanPhilippe Tourigny coupe la toile sur un mannequin Stockman" width={685} height={882} className="order-1 block h-auto w-[92%] md:col-start-1 md:row-start-1 md:w-full" />
          <div className="contents md:col-start-2 md:row-start-1 md:block">
            <h2 id="geste-couture" className={couture.subtitle}>Le geste couture</h2>
            <div className="order-2 space-y-6 text-sm leading-relaxed sm:text-base md:mt-6">
              <p>Avec la toile,<br />la création prend forme.</p>
              <p>Avec la matière,<br />la silhouette prend vie.</p>
            </div>
            <div className={`${couture.couturePair} order-3 grid items-start gap-4 md:mt-8 md:gap-6`}>
              <Image src="/images/la-maison/geste-couture1.webp" alt="Les mains du couturier ajustent le satin indigo sur le mannequin" width={1120} height={1404} className="block h-auto w-full" />
              <Image src="/images/la-maison/geste-couture2.webp" alt="JeanPhilippe Tourigny dans son atelier, à côté du mannequin et du satin indigo" width={1088} height={1445} className="block h-auto w-full" />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
