import { BookOpen, Heart, House, ShoppingBag } from "lucide-react";
import { assetPath } from "@/lib/site";

export default function BrandGlyph({ id }: { id: string }) {
  return <span className={`brand-glyph glyph-${id}`} aria-hidden="true">
    {id === "linkmarry" ? <Heart size={23} fill="currentColor" strokeWidth={1.5} /> :
      id === "highland" ? <img src={assetPath("/showcase/highland-monogram.svg")} width="30" height="30" alt="" /> :
      id === "mimo" ? <span className="mimo-glyph">m</span> :
      id === "commerce" ? <ShoppingBag size={23} strokeWidth={1.6} /> :
      id === "education" ? <BookOpen size={24} strokeWidth={1.7} /> : <House size={23} strokeWidth={1.6} />}
  </span>;
}
