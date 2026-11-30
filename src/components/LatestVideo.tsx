import SectionTitles from "./SectionTitles";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel";

const LatestVideo = () => {
  return (
    <section className="bg-background">
      <SectionTitles title="LATEST VIDEO" />
      <Carousel opts={{ loop: true }}>
        <CarouselContent>
          <CarouselItem>
            <div className="relative">
              <figure className="absolute top-0 left-0 w-20 h-20 before:content-[''] before:absolute before:inset-0 before:bg-active-nav before:z-10"></figure>
              <video controls className="w-full">
                <source src="/media/video-crowd.mp4" type="video/mp4" />
              </video>
              <figure className="absolute bottom-0 right-0 w-20 h-20 after:content-[''] after:absolute after:inset-0 after:bg-active-nav"></figure>
            </div>
          </CarouselItem>
          <CarouselItem>
            <div className="relative">
              <figure className="absolute top-0 left-0 w-20 h-20 before:content-[''] before:absolute before:inset-0 before:bg-active-nav before:z-10"></figure>
              <video controls className="w-full">
                <source src="/media/video-dj-crowd-2.mp4" type="video/mp4" />
              </video>
              <figure className="absolute bottom-0 right-0 w-20 h-20 after:content-[''] after:absolute after:inset-0 after:bg-active-nav"></figure>
            </div>
          </CarouselItem>
          <CarouselItem>
            <div className="relative">
              <figure className="absolute top-0 left-0 w-20 h-20 before:content-[''] before:absolute before:inset-0 before:bg-active-nav before:z-10"></figure>
              <video controls className="w-full">
                <source src="/media/video-dj-crowd1.mp4" type="video/mp4" />
              </video>
              <figure className="absolute bottom-0 right-0 w-20 h-20 after:content-[''] after:absolute after:inset-0 after:bg-active-nav"></figure>
            </div>
          </CarouselItem>
        </CarouselContent>
        <div className="flex justify-center mt-5 gap-5">
          <CarouselPrevious variant="carousel" size="icon-lg" className="relative left-0 " />
          <CarouselNext variant="carousel" size="icon-lg" className="relative right-0" />
        </div>
      </Carousel>
    </section>
  );
};

export default LatestVideo;
