import Link from "next/link";
import { Eye } from "lucide-react";

export function Brand({ onClick }: { onClick?: () => void }) {
  return <Link className="brand" href="/" onClick={onClick} aria-label="Madeye.cloud home">
    <span className="brand-mark"><Eye size={20} strokeWidth={2.5} /></span>
    <span>madeye<span className="brand-accent">.cloud</span></span>
  </Link>;
}
