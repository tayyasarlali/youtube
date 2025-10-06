"use client";

import React, { useState } from "react";
import VideoPlayer from "../components/VideoPlayer";

type Video = {
  id: string;
  title: string;
  src: string;
  author: string;
  views: number;
  uploadedAt: string;
  thumbnail?: string;
  description?: string;
};

const sampleVideos: Video[] = [
  {
    id: "v1",
    title: "Sample Video 1",
    src: "/videos/sample1.mp4", // Add your video in public/videos/sample1.mp4
    author: "Channel A",
    views: 12345,
    uploadedAt: "2025-10-01",
    thumbnail: "/thumbnails/sample1.jpg",
    description: "This is a sample video used for demo purposes.",
  },
  {
    id: "v2",
    title: "Sample Video 2",
    src: "/videos/sample2.mp4",
    author: "Channel B",
    views: 9876,
    uploadedAt: "2025-09-15",
    thumbnail: "/thumbnails/sample2.jpg",
    description: "Another example video.",
  },
];

export default function Page() {
  const [current, setCurrent] = useState<Video>(sampleVideos[0]);

  return (
    <div className="min-h-screen text-gray-900 bg-gray-50">
      <Header />

      <div className="container grid grid-cols-1 gap-6 mx-auto px-4 py-6 lg:grid-cols-4">
        {/* Main Area */}
        <main className="lg:col-span-3">
          <VideoPlayer key={current.id} video={current} />
          <VideoMeta video={current} />
        </main>

        {/* Sidebar */}
        <aside className="lg:col-span-1">
          <h3 className="mb-3 text-lg font-semibold">Recommended</h3>
          <div className="space-y-3">
            {sampleVideos.map((v) => (
              <SuggestedCard
                key={v.id}
                video={v}
                onClick={() => setCurrent(v)}
                active={v.id === current.id}
              />
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}

function Header() {
  return (
    <header className="z-40 sticky top-0 bg-white shadow-sm">
      <div className="container flex items-center justify-between mx-auto px-4 py-3">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 text-white font-bold bg-red-500 rounded-sm">
            YT
          </div>
          <h1 className="text-xl font-semibold">MyTube Clone</h1>
        </div>
        <div className="flex items-center space-x-3">
          <input
            className="px-3 py-1 w-64 border rounded"
            placeholder="Search"
          />
          <button className="px-3 py-1 border rounded">Sign in</button>
        </div>
      </div>
    </header>
  );
}

function VideoMeta({ video }: { video: Video }) {
  return (
    <div className="p-4 mt-4 bg-white rounded shadow">
      <h2 className="text-2xl font-semibold">{video.title}</h2>
      <p className="text-sm text-gray-600">
        {video.views.toLocaleString()} views • {video.uploadedAt}
      </p>

      <div className="mt-3 pt-3 border-t">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">{video.author}</p>
            <p className="text-sm text-gray-600">1M subscribers</p>
          </div>
          <div className="space-x-2">
            <button className="px-3 py-1 border rounded">Like</button>
            <button className="px-3 py-1 border rounded">Share</button>
            <button className="px-3 py-1 border rounded">Save</button>
          </div>
        </div>

        <div className="mt-3 text-sm text-gray-800">
          {video.description}
        </div>
      </div>
    </div>
  );
}

function SuggestedCard({
  video,
  onClick,
  active,
}: {
  video: Video;
  onClick: () => void;
  active?: boolean;
}) {
  return (
    <div
      onClick={onClick}
      className={`flex items-start gap-3 p-2 rounded cursor-pointer ${
        active ? "bg-gray-100" : "hover:bg-gray-50"
      }`}
    >
      <div className="overflow-hidden flex-shrink-0 w-36 h-20 bg-gray-200 rounded">
        {video.thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={video.thumbnail}
            alt={video.title}
            className="object-cover w-full h-full"
          />
        ) : (
          <div className="flex items-center justify-center w-full h-full text-sm text-gray-500">
            No thumb
          </div>
        )}
      </div>
      <div>
        <div className="font-medium text-sm">{video.title}</div>
        <div className="text-xs text-gray-600">
          {video.author} • {video.views.toLocaleString()} views
        </div>
      </div>
    </div>
  );
}
