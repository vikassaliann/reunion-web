import Image from "next/image";

interface LogoProps {
  className?: string;
  alt?: string;
}

export default function Logo({
  className = "h-12 w-12",
  alt = "Reunion Global Logo",
}: LogoProps) {
  return (
    <Image
      src="/logoo.png"
      alt={alt}
      width={120}
      height={120}
      className={className}
      style={{ objectFit: "contain" }}
      priority
    />
  );
}
