import { useEffect, useState } from "react";
import "./App.css";
import { getGIF, searchGIF } from "./action";
import GIFcard from "./GIFcard";

function App() {
  type GifType = {
    id: string | number;
    title: string;
    type: string;
    url: string;
    embed_url: string;
    bitly_url?: string;
    bitly_gif_url?: string;
    original: object;
    // images: original{};
    // add other properties if needed
  };

  const [gif, setGif] = useState<GifType[]>([]);
  const [gifCategories, setGifCategories] = useState<string[]>([
    "GIFs",
    "Stickers",
  ]);
  const [selectedGifCategory, setSelectedGifCategory] = useState<string>(
    gifCategories[0],
  );
  const [searchInput, setSearchInput] = useState<string>("");

  useEffect(() => {
    async function FetchData() {
      const data = await getGIF(selectedGifCategory);
      setGif(data.slice(0, 10));
      console.log(data);
    }
    FetchData()
  }, [selectedGifCategory]);

  async function handleGifSearch(e: React.FormEvent<HTMLFormElement>): Promise<void> {
  e.preventDefault();
  const searchResult = await searchGIF(searchInput, selectedGifCategory);
  setGif(searchResult);
}

  return (
    <div className="min-h-screen text-white bg-black space-y-20">
      <div className="flex flex-col justify-center items-center gap-5">
        <h1 className="text-5xl font-semibold">GIF</h1>
        <form onSubmit={handleGifSearch}>
          <input
          className="px-3 py-1.5 outline-none border border-white rounded-md"
          type="text"
          name="search"
          id="search"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder={`Search ${selectedGifCategory}`}
        />
        <button className="px-4 py-2 rounded-md transition-colors ml-3 border bg-blue-500 hover:bg-blue-600 disabled:hover:bg-blue-500 cursor-pointer disabled:cursor-not-allowed" disabled={searchInput.length == 0} type="submit">Search</button>
        </form>
        <div className="space-x-3">
          {gifCategories.map((cat, id) => (
            <span
              key={id}
              className={`p-2 rounded-lg bg-gray-800 border border-white hover:bg-gray-900 cursor-pointer ${selectedGifCategory == cat ? "bg-gray-900" : ""}`}
              onClick={() => setSelectedGifCategory(gifCategories[id])}
            >
              {cat}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-center items-center pt-5 border-t-2 border-white ">
        <h2 className="text-center font-semibold text-4xl my-5">
          Trending {selectedGifCategory}
        </h2>
        <div className="w-4/5 flex flex-wrap justify-center items-center gap-2">
          {gif.length > 0 ? (
            gif.map((g: GifType | any) => (
              <GIFcard
                key={g.id}
                id={g.id}
                title={g.title}
                type={g.type}
                url={g.images.original.url}
              />
            ))
          ) : (
            <span>No GIF found!</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
