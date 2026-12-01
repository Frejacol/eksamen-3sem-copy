"use client";
import SectionTitles from "./SectionTitles";
import AudioPlayer from "react-h5-audio-player";
import "react-h5-audio-player/lib/styles.css";
import { useState } from "react";
import Image from "next/image";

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
            <button key={index} type="button" onClick={() => setCurrentIndex(index)} className="">
              <Image src={song.thumbnail} width={100} height={100} alt={`${song.title}'s album cover`} className="w-50" />
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default NightClubTracks;
