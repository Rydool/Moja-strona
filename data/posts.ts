export type NewsPost = {
  id: number;
  slug: string;
  title: string;
  date: string;
  content: string;
  images?: string[];
  video?: string; // ← poprawnie: JEDEN link
};

export const posts: NewsPost[] = [
  {
    id: 1,
    slug: "japan-2026",
    title: "Legendary Rover – Japonia 2026",
    date: "2026-03-21",
    content: `
Nasz łazik Legendary Rover zajął 4 miejsce na zawodach Tottori Rover Challenge 2026 w Japonii. 
To najwyższa pozycja spośród wszystkich drużyn spoza Japonii.

Opracowałem moduł analizy gleby, który został wykorzystany w jednej z misji. 
Jego zadaniem było zbadanie gęstości próbki pobranego materiału.

Więcej o module, który przygotowałem:
<a href="/portfolio/modul-analizy-gleby?from=post-1"
   style="font-size: 1.05rem; color: #333; font-weight: 600; text-decoration: underline; display: inline-block; margin-bottom: 4px;">
  Moduł analizy gleby
</a>
<a href="https://legendary.prz.edu.pl/" target="_blank"
   style="font-size: 1.05rem; color: #333; font-weight: 600; text-decoration: underline; display: inline-block; margin-bottom: 4px;">
  Strona Legendary Rover
</a>
<a href="https://b86c96fe-cbec-47d7-b89b-7c4b4d3fdd26.filesusr.com/ugd/de35c0_b6d4987f5d524062905eccded0635705.pdf"
   target="_blank"
   style="font-size: 1.05rem; color: #333; font-weight: 600; text-decoration: underline; display: inline-block; margin-bottom: 4px;">
  Wyniki
</a>


    `,
    images: ["/news/japan1.jpg", "/news/japan2.jpg", "/news/japan3.jpg"],
  },
  {
    id: 2,
    slug: "japan-2026",
    title: "Legendary Rover – Australia 2026",
    date: "2026-03-22",
    content: `
Test
<a href="https://legendary.prz.edu.pl/" target="_blank"
   style="font-size: 1.05rem; color: #333; font-weight: 600; text-decoration: underline; display: inline-block; margin-bottom: 4px;">
  Strona Legendary Rover
</a>
<a href="https://b86c96fe-cbec-47d7-b89b-7c4b4d3fdd26.filesusr.com/ugd/de35c0_b6d4987f5d524062905eccded0635705.pdf"
   target="_blank"
   style="font-size: 1.05rem; color: #333; font-weight: 600; text-decoration: underline; display: inline-block; margin-bottom: 4px;">
  Wyniki
</a>


    `,
    images: ["/news/japan2.jpg", "/news/japan1.jpg", "/news/japan3.jpg"],
    video: "https://www.youtube.com/watch?v=fWRPihlt2ho&list=RDfWRPihlt2ho&start_radio=1",
  },
];
