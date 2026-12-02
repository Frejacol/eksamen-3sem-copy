"use client";
import SectionTitles from "./SectionTitles";
import AudioPlayer from "react-h5-audio-player";
import "react-h5-audio-player/lib/styles.css";
import { useState } from "react";
import Image from "next/image";
import { GoPlay } from "react-icons/go";

const songs = [
  {
    title: "Black Box Funky",
    thumbnail: "/content-img/track_thumb.jpg",
    song: "/media/black-box-funky.mp3",
  },
  {
    title: "Euphoria",
    thumbnail: "/content-img/track1.jpg",
    song: "/media/euphoria.mp3",
  },
  {
    title: "Fashion Red Tape",
    thumbnail: "/content-img/track2.jpg",
    song: "/media/fashion-red-tape.mp3",
  },
  {
    title: "Euphoria",
    thumbnail: "/content-img/track4.jpg",
    song: "/media/euphoria.mp3",
  },
  {
    title: "Fashion Red Tape",
    thumbnail: "/content-img/track5.jpg",
    song: "/media/fashion-red-tape.mp3",
  },
];

const NightClubTracks = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentSong = songs[currentIndex];

  return (
    <section className="bg-background">
      <SectionTitles title="NIGHT CLUB TRACKS" />
      <div className="flex max-md:flex-col-reverse max-md:gap-10 items-center max-md:mb-10">
        <Image src={currentSong.thumbnail} width={100} height={100} alt={`${currentSong.title}'s album cover`} className="w-70 m-auto" />
        <div className="music-player w-full">
          <AudioPlayer src={currentSong.song} header={currentSong.title} />
        </div>
      </div>
      <div className="flex max-md:hidden">
        {/* AI hjalp med hvordan jeg fjerne current song fra sang vælgeren */}
        {songs.map((song, index) => {
          if (index === currentIndex) {
            return null;
          }
          return (
            <div key={index} className="group">
              <div className="relative overflow-hidden">
                <div className="grid grid-cols-1 col-start-1 row-start-1 group-hover:before:bg-background group-hover:before:content-[''] group-hover:before:absolute group-hover:before:w-full group-hover:before:opacity-50 group-hover:before:inset-0">
                  <figure className="group-hover:absolute group-hover:top-0 group-hover:left-0 group-hover:w-10 group-hover:h-10 group-hover:before:content-[''] group-hover:before:absolute group-hover:before:inset-0 group-hover:before:bg-active-nav group-hover:before:z-10 opacity-0 group-hover:opacity-100 -translate-y-10 transition-all duration-300 ease-in group-hover:translate-y-0 z-3"></figure>
                  <button type="button" onClick={() => setCurrentIndex(index)} className="grid">
                    <Image src={song.thumbnail} width={100} height={100} alt={`${song.title}'s album cover`} className="w-50 col-start-1 row-start-1" />
                    <GoPlay className="w-10 h-10 text-active-nav col-start-1 row-start-1 place-self-center opacity-0 group-hover:opacity-100 -translate-y-10 transition-all duration-300 ease-in group-hover:translate-y-0" />
                    <div className="col-start-1 row-start-1 place-self-end w-full z-2 bg-background py-2 px-3 opacity-0 group-hover:opacity-100 translate-y-10 transition-all duration-300 ease-in group-hover:translate-y-0">
                      <p className="font-semibold text-secondary-text pb-2 text-m m-auto">{song.title}</p>
                    </div>
                  </button>
                  <figure className="group-hover:absolute group-hover:bottom-0 group-hover:right-0 group-hover:w-10 group-hover:h-10 after:content-[''] group-hover:after:absolute group-hover:after:inset-0 group-hover:after:bg-active-nav z-3"></figure>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default NightClubTracks;
