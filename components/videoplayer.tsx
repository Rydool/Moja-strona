"use client";

interface VideoPlayerProps {
  url: string;
}

export default function VideoPlayer({ url }: VideoPlayerProps) {
  // Wyciąganie ID filmu z linku YouTube
  const getYouTubeId = (link: string) => {
    try {
      const urlObj = new URL(link);
      return urlObj.searchParams.get("v");
    } catch {
      return null;
    }
  };

  const videoId = getYouTubeId(url);

  if (!videoId) {
    return <p>Nieprawidłowy link do filmu.</p>;
  }

  return (
    <div className="w-full aspect-video rounded-xl overflow-hidden shadow-md my-6">
      <iframe
        className="w-full h-full"
        src={`https://www.youtube.com/embed/${videoId}`}
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
