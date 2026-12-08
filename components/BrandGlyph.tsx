import { BookOpen, Heart, House, ShoppingBag, Building2, Newspaper, Play, MessageCircle, Film, ShieldCheck, FileText } from "lucide-react";
import { assetPath } from "@/lib/site";

export default function BrandGlyph({ id }: { id: string }) {
  return <span className={`brand-glyph glyph-${id}`} aria-hidden="true">
    {id === "linkmarry" ? <Heart size={23} fill="currentColor" strokeWidth={1.5} /> :
      id === "highland" ? <img src={assetPath("/showcase/highland-monogram.svg")} width="30" height="30" alt="" /> :
      id === "mimo" ? <span className="mimo-glyph">m</span> :
      id === "commerce" ? <ShoppingBag size={23} strokeWidth={1.6} /> :
      id === "newzip" ? <Newspaper size={23} strokeWidth={1.6} /> :
      id === "media" ? <Play size={23} strokeWidth={1.6} /> :
      id === "damsojeong" ? <MessageCircle size={23} strokeWidth={1.6} /> :
      id === "mandeulbom" ? <Film size={23} strokeWidth={1.6} /> :
      id === "routeone" ? <ShieldCheck size={23} strokeWidth={1.6} /> :
      id === "zipnote" ? <Building2 size={23} strokeWidth={1.6} /> :
      id === "folvilo" ? <FileText size={23} strokeWidth={1.6} /> :
      id === "education" ? <BookOpen size={24} strokeWidth={1.7} /> : <House size={23} strokeWidth={1.6} />}
  </span>;
}

