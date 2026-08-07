import Image from "next/image";

type SectionImageProps = {
  src: string;
  alt: string;
  aspect?: "16/9" | "21/9" | "4/3";
  className?: string;
  priority?: boolean;
};

const aspectClasses = {
  "16/9": "aspect-[16/9]",
  "21/9": "aspect-[21/9]",
  "4/3": "aspect-[4/3]",
};

export default function SectionImage({
  src,
  alt,
  aspect = "16/9",
  className = "",
  priority = false,
}: SectionImageProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-lg ${aspectClasses[aspect]} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
        className="object-cover"
      />
    </div>
  );
}
