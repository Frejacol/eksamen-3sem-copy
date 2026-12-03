import GallerySlider from "./GallerySlider";
import SectionTitles from "./SectionTitles";
import { getGallery } from "@/fetch/fetches";

const GallerySection = async () => {
  const images = await getGallery.json();

  return (
    <section className="full-bleed bg-background bg-[url(/bg/pattern_bg.jpg)]">
      <SectionTitles title="NIGHT CLUB GALLERY" />
      <GallerySlider images={images} />
    </section>
  );
};

export default GallerySection;
