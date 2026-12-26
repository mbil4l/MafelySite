import Image, { type StaticImageData } from 'next/image';

type Props = { src: StaticImageData; alt: string; preload?: boolean; className?: string };

export function Phone({ src, alt, preload, className = '' }: Props) {
  return (
    <div className={`overflow-hidden rounded-[2.75rem] border-[10px] border-plum-rim bg-plum ${className}`}>
      <Image src={src} alt={alt} preload={preload} className="h-auto w-full" />
    </div>
  );
}
