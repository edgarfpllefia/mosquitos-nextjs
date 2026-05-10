import { discoverValidationDepths } from "next/dist/server/app-render/instant-validation/instant-validation";
import Link from "next/link";

export default function Navbar() {
  return (
    <div className="flex justify-center border-b-1 bg-[#46b47f] pb-2">
      <nav className="flex gap-[5rem]  py-4 px-10 mt-5 text-2xl">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/blog">Blog</Link>
      </nav>
    </div>
  );
}
