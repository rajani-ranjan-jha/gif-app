import { useState } from "react";

interface GIFCardProps {
  id: number | string;
  title: string;
  type?: string;
  url: string;
}

const GIFcard = ({ title, type, url }: GIFCardProps) => {
  const [btn, setbtn] = useState("Copy");
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
    //   alert("Link copied to clipboard!");
      //   document.getElementById("copy-btn").textContent = "Copied!"
      setbtn("Copied!");
    } catch (err) {
      console.error("Failed to copy link:", err);
    }
  };

  const handleDownload = async () => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = (title || "gif") + ".gif";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(link.href);
    } catch (error) {
      console.error("Download failed", error);
    }
  };

  return (
    <div className="group relative flex w-72 flex-col overflow-hidden rounded-xl border border-gray-700 bg-gray-800 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <div className="relative h-48 overflow-hidden">
        <img
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          src={url}
          alt={title}
          loading="lazy"
        />
        {type && (
          <span className="absolute right-2 top-2 rounded-full bg-black/60 px-2 py-1 text-xs font-semibold uppercase text-white backdrop-blur-sm">
            {type}
          </span>
        )}
      </div>

      <div className="flex grow flex-col p-4">
        <h2
          className="mb-1 truncate text-lg font-bold text-white"
          title={title}
        >
          {title || "Untitled GIF"}
        </h2>

        <div className="mt-auto flex gap-2 pt-4">
          <button
            onClick={handleDownload}
            className="flex-1 rounded-lg bg-indigo-600 px-4 py-2 text-center text-sm font-medium text-white transition-colors hover:bg-indigo-700"
          >
            Download
          </button>
          <button
            id="copy-btn"
            onClick={handleCopyLink}
            className="flex-1 rounded-lg bg-gray-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-600"
          >
            {btn}
          </button>
        </div>
      </div>
    </div>
  );
};

export default GIFcard;
