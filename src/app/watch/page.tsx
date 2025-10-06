"use client";
import { useSearchParams } from "next/navigation";


import VideoPlayer from "../components/videoplayer";
import CommentSection from "../components/commentSection";

export default function WatchPage() {
  const params = useSearchParams();
  const id = params.get("id");

  const videoData = {
    "1": {
      title: "React Tutorial - Beginner to Pro",
      url: "https://www.w3schools.com/html/mov_bbb.mp4",
      views: 12000,
    },
    "2": {
      title: "Next.js 15 Crash Course",
      url: "https://www.w3schools.com/html/movie.mp4",
      views: 9800,
    },
  };

  const video = videoData[id as keyof typeof videoData];

  if (!video) return <p className="p-4">Video not found</p>;

  return (
    <main className="p-4 mx-auto max-w-4xl">
      <VideoPlayer videoUrl={video.url} />
      <h1 className="mt-4 text-2xl font-bold">{video.title}</h1>
      <p className="mb-4 text-gray-500">{video.views.toLocaleString()} views</p>

      <CommentSection />
    </main>
  );
}
