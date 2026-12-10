"use client";

import { useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Plus, X, ZoomIn } from "lucide-react";
import { panels } from "./panels";
import styles from "./majorelle.module.css";

const photos = {
  portrait: { src: "IMG_1952.jpg", width: 1284, height: 1910, alt: "Shana porte la Tunique Majorelle au jardin Majorelle" },
  front: { src: "tunique-majorelle-ghost-devant.png", width: 1121, height: 1403, alt: "Tunique Majorelle, vue de face" },
  back: { src: "tunique-majorelle-ghost-dos.png", width: 1122, height: 1402, alt: "Tunique Majorelle, vue de dos" },
  embroidery: { src: "majorelle-broderie.jpg", width: 1284, height: 1529, alt: "Détail du motif brodé de la Tunique Majorelle" },
};

const sizes = ["Small", "Medium", "Large"] as const;
const orderUrl = "https://wa.me/212617682235";
type Photo = keyof typeof photos;
type ZoomPhoto = Exclude<Photo, "embroidery">;
type Overlay = { panel: keyof typeof panels } | { photo: ZoomPhoto };

function Photograph({ photo, onZoom }: { photo: Photo; onZoom?: (event: MouseEvent<HTMLButtonElement>) => void }) {
  const { src, ...attributes } = photos[photo];

  return (
    <div className={styles.photograph}>
      <Image {...attributes} src={`/images/galleries/editions/majorelle/${src}`} priority={photo === "portrait"} unoptimized />
      {onZoom && (
        <button type="button" className={styles.zoom} aria-haspopup="dialog" aria-label={`Agrandir : ${attributes.alt}`} onClick={onZoom}>
          <ZoomIn size={26} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export default function Majorelle() {
  const [size, setSize] = useState<(typeof sizes)[number]>();
  const [showSizeError, setShowSizeError] = useState(false);
  const firstSize = useRef<HTMLInputElement>(null);
  const [overlay, setOverlay] = useState<Overlay>();
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const panel = overlay && "panel" in overlay ? panels[overlay.panel] : undefined;
  const zoom = overlay && "photo" in overlay ? overlay.photo : undefined;
  const orderHref = size
    ? `${orderUrl}?text=${encodeURIComponent(`Bonjour, je souhaite commander la Tunique Majorelle en Bleu Majorelle, taille ${size}.`)}`
    : undefined;

  function open(event: MouseEvent<HTMLButtonElement>, content: Overlay) {
    opener.current = event.currentTarget;
    setOverlay(content);
    dialog.current?.showModal();
  }

  return (
    <main className={styles.page}>
      <div className={styles.layout}>
        <div className={styles.heading}>
          <Link className={styles.back} href="/galleries/editions">
            <ArrowLeft size={17} aria-hidden="true" /> Retour aux Éditions
          </Link>
          <h1>Tunique Majorelle</h1>
        </div>

        <div className={styles.portrait}>
          <Photograph photo="portrait" onZoom={(event) => open(event, { photo: "portrait" })} />
        </div>

        <section className={styles.details} aria-label="Choisir la Tunique Majorelle">
          <p className={styles.price}>290 €</p>
          <h2 className={styles.label}>Coloris</h2>
          <p className={styles.color}><span aria-hidden="true" /> Bleu Majorelle</p>

          <fieldset className={styles.sizes} aria-describedby={showSizeError ? "majorelle-size-error" : undefined}>
            <legend className={styles.label}>Tailles</legend>
            <div className={styles.options}>
              {sizes.map((option) => (
                <label key={option}>
                  <input
                    ref={option === sizes[0] ? firstSize : undefined}
                    type="radio"
                    name="majorelle-size"
                    value={option}
                    checked={size === option}
                    aria-invalid={showSizeError || undefined}
                    onChange={() => {
                      setSize(option);
                      setShowSizeError(false);
                    }}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
            {showSizeError && (
              <p id="majorelle-size-error" className={styles.sizeError} role="alert">
                Choisissez une taille pour commander
              </p>
            )}
          </fieldset>
          <button type="button" className={styles.guide} aria-haspopup="dialog" onClick={(event) => open(event, { panel: "size" })}>
            Guide des tailles
          </button>

          {orderHref ? (
            <a className={styles.order} href={orderHref} target="_blank" rel="noopener noreferrer">
              Commander la pièce
            </a>
          ) : (
            <button type="button" className={styles.order} onClick={() => {
              setShowSizeError(true);
              firstSize.current?.focus();
            }}>
              Commander la pièce
            </button>
          )}
          <Link className={styles.contact} href="/contact">Contacter la Maison</Link>

          <div className={styles.rows}>
            {(["description", "shipping"] as const).map((key) => (
              <button key={key} type="button" aria-haspopup="dialog" onClick={(event) => open(event, { panel: key })}>
                {panels[key].title} <Plus size={19} aria-hidden="true" />
              </button>
            ))}
          </div>
        </section>

        <div className={styles.views}>
          <Photograph photo="front" onZoom={(event) => open(event, { photo: "front" })} />
          <Photograph photo="back" onZoom={(event) => open(event, { photo: "back" })} />
        </div>

        <div className={styles.editorial}>
          <p>Entre le corps et le lieu,<br />la couleur devient matière.</p>
          <p>Le bleu n’est pas une couleur,<br />c’est une mémoire.</p>
          <Photograph photo="embroidery" />
        </div>
      </div>

      <dialog
        ref={dialog}
        className={styles.overlay}
        aria-labelledby={panel ? "majorelle-panel-title" : undefined}
        aria-label={zoom ? photos[zoom].alt : undefined}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onClose={() => {
          setOverlay(undefined);
          opener.current?.focus({ preventScroll: true });
        }}
      >
        <button type="button" className={styles.close} aria-label="Fermer" autoFocus onClick={() => dialog.current?.close()}>
          <X size={25} aria-hidden="true" />
        </button>
        {panel && (
          <section className={styles.panel}>
            <h2 id="majorelle-panel-title">{panel.title}</h2>
            <p className={styles.subtitle}>Tunique Majorelle</p>
            {panel.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </section>
        )}
        {zoom && <div className={styles.enlarged}><Photograph photo={zoom} /></div>}
      </dialog>
    </main>
  );
}
