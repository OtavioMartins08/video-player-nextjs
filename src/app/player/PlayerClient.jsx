"use client";

import { useRef, useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlay,
  faPause,
  faForward,
  faBackward,
  faVolumeHigh,
  faVolumeXmark,
} from "@fortawesome/free-solid-svg-icons";

export default function PlayerLocalVideo() {
  const videoRef = useRef(null);
  const progressRef = useRef(null);
  const [videoSrc, setVideoSrc] = useState("");
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState("0:00");
  const [duration, setDuration] = useState("0:00");

  useEffect(() => {
    if (videoRef.current) videoRef.current.volume = volume;
  }, []);

  useEffect(() => {
    if (videoRef.current) videoRef.current.volume = muted ? 0 : volume;
  }, [volume, muted]);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setVideoSrc(url);
    setPlaying(false);
    setTimeout(() => {
      videoRef.current.play();
      setPlaying(true);
    }, 200);
  };

  const playVideo = () => {
    videoRef.current.play();
    setPlaying(true);
  };

  const pauseVideo = () => {
    videoRef.current.pause();
    setPlaying(false);
  };

  const togglePlay = () => {
    playing ? pauseVideo() : playVideo();
  };

  const skipForward = () => {
    videoRef.current.currentTime = Math.min(
      videoRef.current.currentTime + 10,
      videoRef.current.duration
    );
  };

  const skipBackward = () => {
    videoRef.current.currentTime = Math.max(
      videoRef.current.currentTime - 10,
      0
    );
  };

  const toggleMute = () => {
    setMuted(!muted);
  };

  const onTimeUpdate = () => {
    const v = videoRef.current;
    progressRef.current.max = v.duration || 0;
    progressRef.current.value = v.currentTime;
    setCurrentTime(formatTime(v.currentTime));
    setDuration(formatTime(v.duration));
  };

  const onSeek = (e) => {
    videoRef.current.currentTime = e.target.value;
  };

  const formatTime = (sec = 0) => {
    if (isNaN(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = String(Math.floor(sec % 60)).padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleVolume = (e) => {
    setVolume(parseFloat(e.target.value));
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#0e0e0e] text-white px-4">
      <div className="bg-[#1b1b1b] p-6 rounded-3xl w-full max-w-md shadow-xl flex flex-col items-center gap-4 border border-gray-700/40">
        <input
          type="file"
          accept="video/*"
          onChange={handleFile}
          className="w-full bg-[#111] border border-gray-700 rounded-xl p-3 text-sm cursor-pointer"
        />

        {videoSrc ? (
          <video
            ref={videoRef}
            src={videoSrc}
            className="w-full rounded-xl mt-2 border border-gray-700"
            onTimeUpdate={onTimeUpdate}
          />
        ) : (
          <div className="w-full h-48 rounded-xl bg-black/30 border border-gray-700 flex items-center justify-center text-gray-400 text-sm">
            Selecione um vídeo para iniciar
          </div>
        )}

        <div className="flex justify-center items-center gap-5 mt-3">
          <button
            onClick={skipBackward}
            className="w-11 h-11 rounded-full bg-[#111] hover:bg-white/10 border border-gray-600 flex items-center justify-center text-lg"
          >
            <FontAwesomeIcon icon={faBackward} />
          </button>

          <button
            onClick={togglePlay}
            className="w-14 h-14 rounded-full bg-[#111] hover:bg-white/10 border-2 border-gray-300 flex items-center justify-center text-2xl"
          >
            <FontAwesomeIcon icon={playing ? faPause : faPlay} />
          </button>

          <button
            onClick={skipForward}
            className="w-11 h-11 rounded-full bg-[#111] hover:bg-white/10 border border-gray-600 flex items-center justify-center text-lg"
          >
            <FontAwesomeIcon icon={faForward} />
          </button>
        </div>

        <div className="flex items-center gap-3 w-full mt-2">
          <span className="text-xs w-12 text-right">{currentTime}</span>
          <input
            type="range"
            ref={progressRef}
            defaultValue="0"
            onInput={onSeek}
            className="flex-1 accent-white"
          />
          <span className="text-xs w-12 text-left">{duration}</span>
        </div>

        <div className="flex flex-col items-center w-full mt-2 gap-2">
          <div className="flex items-center gap-3">
            <button onClick={toggleMute} className="text-xl hover:text-gray-300">
              <FontAwesomeIcon icon={muted ? faVolumeXmark : faVolumeHigh} />
            </button>

            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={muted ? 0 : volume}
              onChange={handleVolume}
              className="w-40 accent-white"
              disabled={muted}
            />
          </div>

          <p className="text-sm text-gray-300">
            {muted ? "Som mutado" : `Volume: ${(volume * 100).toFixed(0)}%`}
          </p>
        </div>
      </div>
    </div>
  );
}
