"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Play, Plus, X, ZoomIn, ZoomOut } from "lucide-react";
import { panels } from "../majorelle/panels";
import s from "./zellige.module.css";

const base = "/images/galleries/editions/zellige/";
const colors = ["Parme", "Blanc", "Rouge"];
const images = ["parme", "blanc", "rouge", "face", "dos"];
const price = 240;
const key = "jpt:cart:zellige";
type Item = { model: string; price: number; color: string; size: string };

export default function Zellige() {
  const [color, setColor] = useState(colors[0]);
  const [size, setSize] = useState("");
  const [error, setError] = useState(false);
  const first = useRef<HTMLInputElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [cart, setCart] = useState<Item[]>([]);
  const [temporary, setTemporary] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || "[]");
      if (Array.isArray(saved)) setCart(saved);
    } catch { setTemporary(true); }
  }, []);

  function update(items: Item[]) {
    setCart(items);
    try { localStorage.setItem(key, JSON.stringify(items)); }
    catch { setTemporary(true); }
  }

  function add() {
    if (!size) {
      setError(true);
      first.current?.focus();
      return;
    }
    update([...cart, { model: "Top Zellige", price, size, color }]);
  }

  function show(i: number) {
    setZoom(false);
    setIndex((i + images.length) % images.length);
    if (!viewer.current?.open) viewer.current?.showModal();
  }

  function photo(i: number) {
    const name = images[i];
    const alt = "Top Zellige " + (colors[i] || "rouge, vue de " + name);
    return <button className={s.photo} key={name} aria-label={"Agrandir " + alt} onClick={() => show(i)}>
      <Image fill unoptimized src={base + name + ".webp"} alt={alt} />
      <ZoomIn size={19} />
    </button>;
  }

  const order = cart.map(item => item.model + " " + item.color + ", taille " + item.size + " — " + item.price + " €").join("\n");

  return <main className={s.page}>
    <div className={s.gallery}>
      <div className={s.strip}>
        {[0,1,2].map(photo)}
        <button className={s.play} onClick={() => {
          if (film.current) {
            film.current.currentTime = 0;
            void film.current.play();
          }
        }}><Play size={13}/> Film</button>
      </div>
      <video ref={film} className={s.film} autoPlay muted loop playsInline preload="metadata"
        aria-label="Top Zellige en mouvement" poster={base + "poster.webp"} src={base + "film.mp4"}
        onClick={e => e.currentTarget.paused ? void e.currentTarget.play() : e.currentTarget.pause()} />
      <div className={s.views}>{[3,4].map(photo)}</div>
    </div>
    <section className={s.info}>
      <Link href="/galleries/editions">Les Éditions</Link>
      <h1>Top Zellige</h1>
      <p className={s.price}>{price} €</p>
      <div className={s.poem}>
        <p>Le Top Zellige, conçu comme un talisman,<br/>porte en lui la vibration d’une géométrie sacrée.</p>
        <p>Brodé de mémoire et d’infini,<br/>le satin effleure la peau avec la douceur d’un secret.</p>
      </div>
      <fieldset className={s.colors}>
        <legend>Coloris — {color}</legend>
        {colors.map((c,i) => <button key={c} aria-label={c} aria-pressed={color === c}
          style={{backgroundColor:["#b38aca","#fff","#cc0713"][i]}} onClick={() => setColor(c)} />)}
      </fieldset>
      <fieldset aria-describedby={error ? "size-error" : undefined}>
        <legend>Taille</legend>
        {["S/M","M/L"].map((value,i) => <label key={value}>
          <input type="radio" name="size" value={value} checked={size === value} ref={i ? undefined : first}
            aria-invalid={error} onChange={() => { setSize(value); setError(false); }} />
          <span>{value}</span>
        </label>)}
        {error && <p id="size-error" role="alert">Choisissez une taille pour commander</p>}
      </fieldset>
      <button className={s.add} onClick={add}>Ajouter au panier</button>
      <div aria-live="polite">
        {!!cart.length && <div className={s.cart}>
          <strong>Panier — {cart.reduce((sum,item) => sum + item.price,0)} €</strong>
          {cart.map((item,i) => <p key={i}>{item.model} · {item.color} · {item.size} · {item.price} €
            <button aria-label={"Retirer " + item.color + " " + item.size} onClick={() => update(cart.filter((_,j) => j !== i))}><X size={18}/></button></p>)}
          {temporary && <p>Ce panier sera perdu en quittant la page.</p>}
          <a href={"https://wa.me/212617682235?text=" + encodeURIComponent("Bonjour, je souhaite commander\n" + order)} target="_blank" rel="noopener noreferrer">Commander sur WhatsApp</a>
        </div>}
      </div>
      <details><summary>Descriptif <Plus size={17}/></summary>
        <p>Top en satin à manches courtes et encolure bateau. Un motif géométrique inspiré du zellige est brodé sur le devant. Le dos est uni.</p>
      </details>
      <details><summary>{panels.shipping.title} <Plus size={17}/></summary>
        {panels.shipping.paragraphs.length ? panels.shipping.paragraphs.map(p => <p key={p}>{p}</p>) :
          <p><Link href="/contact">Contactez la Maison</Link> pour connaître les délais de livraison et les conditions de retour.</p>}
      </details>
    </section>
    <dialog ref={viewer} className={s.viewer} aria-label="Photographies du Top Zellige"
      onKeyDown={e => {
        if (e.key === "ArrowLeft") show(index-1);
        if (e.key === "ArrowRight") show(index+1);
      }}>
      <button aria-label="Fermer" onClick={() => viewer.current?.close()}><X/></button>
      <button aria-label="Photo précédente" onClick={() => show(index-1)}><ChevronLeft/></button>
      <button aria-label="Photo suivante" onClick={() => show(index+1)}><ChevronRight/></button>
      <button aria-label={zoom ? "Réduire" : "Zoomer"} onClick={() => setZoom(!zoom)}>{zoom ? <ZoomOut/> : <ZoomIn/>}</button>
      <div key={index} data-zoom={zoom}>
        <Image unoptimized width={1254} height={1254} src={base + images[index] + ".webp"} alt={"Top Zellige " + images[index]} onClick={() => setZoom(!zoom)} />
      </div>
    </dialog>
  </main>;
}
