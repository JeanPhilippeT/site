import type { Metadata } from "next";
import heading from "../page-heading.module.css";
import styles from "./maison.module.css";
import Image from "next/image";
import Link from "next/link";
import { existsSync } from "node:fs";
import { join } from "node:path";

export const metadata: Metadata = {
  title: "La Maison — JeanPhilippe Tourigny",
};

const drawingVideo = "videos/la-maison/dessin.mp4";

function MediaPlaceholder({ label, className }: { label: string; className: string }) {
  return (
    <div className={`grid place-items-center bg-[#DED4C8] px-5 text-center ${className}`}>
      <span className="text-[11px] uppercase tracking-[0.18em] text-[#51483F]">
        {label}
      </span>
    </div>
  );
}

export default function LaMaisonPage() {
  const hasDrawingVideo = existsSync(join(process.cwd(), "public", drawingVideo));

  return (
    <main id="maison-page" className={`${styles.page} text-black`}>
      <div className={`${styles.editorial} mx-auto max-w-[1440px] px-6 pb-20 pt-10 sm:px-10 lg:px-16 lg:pb-32 lg:pt-16`}>
        <section aria-labelledby="maison-title" className="grid items-start gap-8 md:grid-cols-12 lg:gap-10">
          <div className="md:col-span-5">
            <h1 id="maison-title" className={`${heading.title} ${styles.title}`}>La Maison</h1>
            <div className={`${styles.presencePlacement} mt-6 md:mt-12 md:text-right lg:mt-16`}>
              <h2 className={styles.subtitle}>La présence</h2>
              <div className={`${styles.presence} mt-4 space-y-4 text-sm leading-relaxed sm:text-base`}>
                <p>L’assurance, l’élégance, l’allure et la liberté</p>
                <p>le bonheur d’être soi</p>
                <p>apparaître sans se dévoiler.</p>
              </div>
            </div>
          </div>
          <div className="grid gap-6 md:col-span-7 md:gap-8">
            <Image src="/images/la-maison/silhouette-robe-mouvement.png" alt="Amina en robe-poncho nude rosé, la mousseline en mouvement et deux silhouettes floues en arrière-plan" width={1122} height={1402} className="block h-auto w-2/3 justify-self-end" />
            <Image src="/images/la-maison/maison-baudelaire.webp" alt="Vers manuscrits de Charles Baudelaire, À une passante" width={1983} height={793} className="block h-auto w-full max-w-[36rem] justify-self-end" />
          </div>
        </section>

        <section id="collage-inspirations" aria-labelledby="maison-resonances" className="relative mt-10 grid items-start gap-12 md:mt-8 md:grid-cols-12 md:gap-x-8 lg:gap-x-10">
          <div className="contents md:col-span-6 md:grid md:gap-14">
            <div className={styles.burnous}>
              <figure className="w-[76.666667%]">
                <Image src="/images/la-maison/femme-burnous-indigo.webp" alt="Femme enveloppée dans un burnous en mohair indigo, dans une architecture marocaine épurée." width={1199} height={1312} className="block h-auto w-full" />
                <figcaption className="mt-2 text-xs italic">Évocation contemporaine en hommage à Irving Penn.</figcaption>
              </figure>
              <div className="mt-8 max-w-prose space-y-5 text-sm leading-relaxed sm:text-base">
                <p>« Le regard d’Irving Penn sur le Maroc m’a beaucoup touché. »</p>
                <p>De la rencontre de la couture parisienne avec la culture et la poésie des savoir-faire du Maroc naît une autre manière d’envisager le vêtement, qui nourrit l’imaginaire de la Maison.</p>
              </div>
            </div>
            <div>
              <figure className={`${styles.rothkoFigure} w-3/4 max-w-[362px]`}>
                <Image src="/images/la-maison/maison-rothko.png" alt="Œuvre verticale de Rothko dans des nuances de bleu" width={362} height={522} className="block h-auto w-full" />
                <figcaption className="mt-2 text-center text-xs leading-tight">
                  <span className="block">Mark Rothko</span>
                  <cite className="block italic">Green on Blue (Earth-Green and White), 1956</cite>
                  <span className="block text-[11px] text-[#333333]">© 1998 Kate Rothko Prizel &amp; Christopher Rothko - Adagp, Paris, 2026</span>
                </figcaption>
              </figure>
            </div>
          </div>
          <div className={`${styles.natureColumn} grid gap-8 md:col-span-6 md:col-start-7 md:row-start-1 md:gap-7`}>
            <figure className="w-[72%] justify-self-center md:w-[67%]">
              <Image
                src="/images/la-maison/nature-roses-nick-knight.webp"
                alt="Roses blanches en clair-obscur, dans des nuances gris bleuté"
                width={1284}
                height={1484}
                className="block h-auto w-full"
              />
              <figcaption className="mt-2 text-center text-xs leading-tight">
                <span className="block">Nick Knight</span>
                <cite className="block italic">Roses (Les Roses), 2019</cite>
              </figcaption>
            </figure>
            <div className="md:ml-[calc((100%+var(--nature-gap))*2/7)]">
              <h2 id="maison-resonances" className={styles.subtitle}>Les résonances</h2>
              <div className="mt-5 space-y-5 text-sm leading-relaxed sm:text-base md:space-y-3">
                <p>La poésie comme état d’esprit</p>
                <p>l’ampleur d’un drapé, la fluidité d’une robe</p>
                <p>L’art et la nature, ses formes et ses couleurs</p>
                <p>la profondeur d’un bleu</p>
                <p>L’ombre et la lumière, l’intime et l’ailleurs</p>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="maison-creation" className={`${styles.creation} mt-16 grid items-start gap-7 md:mt-8 lg:grid-cols-12 lg:gap-10`}>
          <div className={`${styles.creationText} lg:col-span-5 lg:row-start-1 lg:text-right`}>
            <h2 id="maison-creation" className={styles.subtitle}>La création</h2>
            <p className="mt-4 text-sm leading-relaxed sm:text-base">
              La page blanche. Le premier trait.
              <br />
              Saisir une allure, imaginer un volume, suggérer un mouvement
            </p>
          </div>
          <div className="min-w-0 w-4/5 justify-self-end lg:col-span-7 lg:col-start-6 lg:row-start-1 -translate-y-4 lg:-translate-y-1/4">
            {hasDrawingVideo ? (
              <video
                aria-label="Vidéo de dessin"
                src={`/${drawingVideo}`}
                className="block h-auto w-full"
                autoPlay
                muted
                playsInline
                loop
                controls
              />
            ) : (
              <MediaPlaceholder label="Vidéo de dessin" className="aspect-video" />
            )}
          </div>
        </section>

        <section aria-labelledby="maison-moulage" className={`${styles.couture} mt-16 grid items-start gap-6 lg:-mt-6`}>
          <Image src="/images/la-maison/jp-stockman-ciseau.webp" alt="JeanPhilippe Tourigny coupe la toile sur un mannequin Stockman" width={685} height={882} className="order-1 block h-auto w-[92%] md:col-start-1 md:row-start-1 md:w-full" />
          <div className="contents md:col-start-2 md:row-start-1 md:block">
            <h2 id="maison-moulage" className={styles.subtitle}>Le geste couture</h2>
            <div className="order-2 space-y-6 text-sm leading-relaxed sm:text-base md:mt-6">
              <p>Avec la toile,<br />la création prend forme.</p>
              <p>Avec la matière,<br />la silhouette prend vie.</p>
            </div>
            <div className={`${styles.couturePair} order-3 grid items-start gap-4 md:mt-8 md:gap-6`}>
              <Image src="/images/la-maison/geste-couture1.webp" alt="Les mains du couturier ajustent le satin indigo sur le mannequin" width={1120} height={1404} className="block h-auto w-full" />
              <Image src="/images/la-maison/geste-couture2.webp" alt="JeanPhilippe Tourigny dans son atelier, à côté du mannequin et du satin indigo" width={1088} height={1445} className="block h-auto w-full" />
            </div>
          </div>
        </section>

        <section aria-labelledby="maison-rencontre" className="mt-[78.4px] text-center md:mt-28 lg:mt-14">
          <h2 id="maison-rencontre" className={styles.subtitle}>Poursuivre la rencontre</h2>
          <div className="mx-auto mt-4 grid w-full max-w-[20rem] auto-rows-fr gap-10 sm:gap-12">
            <Link href="/blog" className={`${styles.cta} grid place-items-center`}>
              Découvrir le Journal →
            </Link>
            <Link href="/galleries" className={`${styles.cta} grid place-items-center`}>
              Découvrir les collections →
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
