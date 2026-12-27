declare const __IMAGE_VERSIONS__: Record<string, string>

/** Address of a picture in public/img, with a version that changes along with the file. */
export const image = (name: string) =>
  `${import.meta.env.BASE_URL}img/${name}?v=${__IMAGE_VERSIONS__[`img/${name}`]}`
