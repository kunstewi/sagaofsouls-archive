import { notFound } from "next/navigation";
import { GALLERIES } from "../../_data/galleries";
import GalleryPage from "../../_features/gallery-page";

export function generateStaticParams() {
  return GALLERIES.map(({ id }) => ({ slug: id }));
}

type Props = { params: Promise<{ slug: string }> };

async function getGallery(params: Props["params"]) {
  const { slug } = await params;
  const gallery = GALLERIES.find(({ id }) => id === slug);
  if (!gallery) notFound();
  return gallery;
}

export async function generateMetadata({ params }: Props) {
  const gallery = await getGallery(params);
  return { title: gallery.coupleName, description: gallery.galleryTitle };
}

export default async function Page({ params }: Props) {
  const gallery = await getGallery(params);
  return <GalleryPage key={gallery.id} gallery={gallery} />;
}
