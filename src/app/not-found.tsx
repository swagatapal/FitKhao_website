import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="container-x grid grid-cols-1 min-h-[80vh] items-center gap-12 pb-24 pt-32 lg:grid-cols-2">
      <div>
        <p className="eyebrow">404</p>
        <h1 className="display-lg mt-4">This plate is empty.</h1>
        <p className="lead mt-5 max-w-md">The page you were looking for isn&apos;t here. Let&apos;s get you something good.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="/" size="lg">Go home</ButtonLink>
          <ButtonLink href="/menu" size="lg" variant="outline">Explore Food</ButtonLink>
        </div>
      </div>
      <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-full bg-brand-800">
        <Image src="/dishes/tomato-soup.webp" alt="" fill sizes="448px" className="object-cover" />
      </div>
    </div>
  );
}
