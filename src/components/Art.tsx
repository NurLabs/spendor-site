import { image } from '@/lib/asset'

/** One of the app's 3D icons. Decorative, so screen readers skip it. */
export function Art({ name, size, className }: { name: string; size: number; className?: string }) {
  return <img src={image(`icons/${name}.webp`)} alt="" width={size} height={size} decoding="async" className={className} />
}
