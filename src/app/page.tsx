import Link from "next/link";
import VideoCard from "./components/videoCard";


const videos = [
  {
    id: "1",
    title: "React Tutorial - Beginner to Pro",
    thumbnail: "https://i.ytimg.com/vi/w7ejDZ8SWv8/maxresdefault.jpg",
    views: 12500,
  },
  {
    id: "2",
    title: "Next.js 15 Crash Course",
    thumbnail: "https://i.ytimg.com/vi/1WmNXEVia8I/maxresdefault.jpg",
    views: 8900,
  },
  {
    id: "3",
    title: "Tailwind CSS Animation Tricks",
    thumbnail: "https://i.ytimg.com/vi/pfaSUYaSgRo/maxresdefault.jpg",
    views: 6400,
  },
];

export default function HomePage() {
  return (
    <main>
      <h1 className="mb-6 text-2xl font-bold md:text-3xl">Recommended Videos</h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video) => (
          <Link key={video.id} href={`/watch?id=${video.id}`}>
            <VideoCard {...video} />
          </Link>
        ))}
      </div>
    </main>
  );
}
