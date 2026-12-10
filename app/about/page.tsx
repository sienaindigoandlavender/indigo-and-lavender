import Image from "next/image";
import { Page } from "@/components/Shop";

export const metadata = {
  title: "About · Indigo & Lavender",
  description: "Mediterranean living, the slow kind. Indigo & Lavender was founded in 2012 by Jacqueline P. Ng.",
  alternates: { canonical: "https://indigoandlavender.love/about" },
};

export default function About() {
  return (
    <Page title="About">
      <div className="serif-read">
      <div className="relative aspect-[4/5] mb-12 -mx-0">
        <Image src="/journal/a-long-lunch.jpg" alt="A long lunch under a fig tree: tomatoes, rosé and figs on a striped fouta" fill sizes="(max-width: 768px) 100vw, 672px" className="object-cover" priority />
      </div>

      <h2>Mediterranean living</h2>
      <p>
        It is the long lunch that runs into the afternoon, the shutters half closed against the heat, the basket on the
        kitchen chair still holding the morning&apos;s peaches. A towel dries on the terrace rail. Someone has left a
        blanket on the sofa for the cool of the evening, when the doors stay open and the house smells of the sea and of
        whatever is on the stove.
      </p>
      <p>
        We make things for that house, whether it is a flat in Marseille, a farmhouse in Puglia or a summer place on the
        Turkish coast. Good bread, clean linen and a basket by the door will take you most of the way there.
      </p>

      <h2>The founder</h2>
      <p>
        Indigo &amp; Lavender was founded in 2012 by Jacqueline P. Ng. Its baskets, blankets and rugs
        went into homes across North America and Europe, through Chairish, One Kings Lane, Domino and Wayfair.
      </p>
      <p>
        She lives in Marrakech, where she is the host and architect behind{" "}
        <a href="https://www.riaddisiena.com" target="_blank" rel="noopener">Riad di Siena</a>, and also the founder of{" "}
        <a href="https://www.slowmorocco.com" target="_blank" rel="noopener">Slow Morocco</a> and{" "}
        <a href="https://www.zfriti.com" target="_blank" rel="noopener">Zfriti</a>.
      </p>
      </div>
    </Page>
  );
}
