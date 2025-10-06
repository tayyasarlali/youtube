interface VideoCardProps {
  id: string;
  title: string;
  thumbnail: string;
  views: number;
}

export default function VideoCard({ title, thumbnail, views }: VideoCardProps) {
  return (
    <div className="overflow-hidden bg-white rounded-xl shadow hover:shadow-lg transition">
      <img
        src={thumbnail}
        alt={title}
        className="object-cover w-full h-48 transition-transform hover:scale-105"
      />
      <div className="p-3">
        <h3 className="text-sm font-semibold line-clamp-2">{title}</h3>
        <p className="mt-1 text-gray-500 text-xs">
          {views.toLocaleString()} views
        </p>
      </div>
    </div>
  );
}
