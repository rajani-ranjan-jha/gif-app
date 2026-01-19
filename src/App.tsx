import { useEffect, useState } from "react";
import "./App.css";
import {
  getGIF,
  getSearchSuggestions,
  getTrendingSearchTerms,
  searchGIF,
} from "./action";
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
  };

  const [gif, setGif] = useState<GifType[]>([]);
  const gifCategories = ["GIFs", "Stickers"];
  const [searchSuggestions, setSearchSuggestions] = useState<string[]>([]);
  const [selectedGifCategory, setSelectedGifCategory] = useState<string>(
    gifCategories[0],
  );
  const [searchInput, setSearchInput] = useState<string>("");

  useEffect(() => {
    async function FetchData() {
      const data = await getGIF(selectedGifCategory);
      setGif(data);
      // console.log(data);
    }
    FetchData();
  }, [selectedGifCategory]);

  async function handleGifSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const searchResult = await searchGIF(searchInput, selectedGifCategory);
    setGif(searchResult);
  }

  async function handleDefaultSuggestions() {
    const data = await getTrendingSearchTerms();
    setSearchSuggestions(data.slice(0, 5));
    // console.log("default suggestions: ", data);
  }
  async function handleSearchSuggestions(term: string) {
    const data = await getSearchSuggestions(term);
    const arr: string[] = [];
    for (let i = 0; i < 5; i++) {
      arr.push(data[i].name);
    }
    setSearchSuggestions(arr);
    // console.log("search suggestions: ", data);
  }

  return (
    <div className="min-h-screen text-white bg-black space-y-20">
      <div className="text-xl py-10 flex flex-col justify-center items-center gap-5">
        <h1 className="text-5xl font-semibold bg-linear-to-r from-indigo-500 to-white bg-clip-text text-transparent">GIF GOAT 🐐</h1>
        <p className="text-center text-lg">Search, Download, Share GIFs and Stickers</p>
        <form
          className=" w-full flex items-center justify-center"
          onSubmit={handleGifSearch}
        >
          <div className="relative flex flex-col">
            <input
              className="px-3 py-1.5 outline-none border border-white rounded-md"
              type="text"
              name="search"
              id="search"
              autoComplete="off"
              value={searchInput}
              onClick={() => handleDefaultSuggestions()}
              onChange={(e) => {
                setSearchInput(e.target.value);
                handleSearchSuggestions(e.target.value);
              }}
              placeholder={`Search ${selectedGifCategory}`}
            />
            {/* suggestion div */}
            {searchSuggestions && searchSuggestions.length > 0 && (
              <div className="absolute top-10 w-full bg-black/50 flex flex-col text-left py-2 text-sm gap-1 border-2 rounded-md rounded-t-none border-t-0">
                {searchSuggestions.map((item, index) => (
                  <button
                    className="px-2 text-left hover:bg-white/20 cursor-pointer"
                    key={index}
                    onClick={() => {
                      setSearchInput(item);
                      setSearchSuggestions([]);
                      document.getElementById("submit-btn")?.click();
                    }}
                    // type='submit'
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            id="submit-btn"
            className="px-4 py-2 rounded-md transition-colors ml-3 border bg-indigo-500 hover:bg-indigo-600 disabled:hover:bg-indigo-500 cursor-pointer disabled:cursor-not-allowed"
            disabled={searchInput.length == 0}
            type="submit"
          >
            Search
          </button>
        </form>
        <div className="space-x-3">
          {gifCategories.map((cat, id) => (
            <span
              key={id}
              className={`p-2 rounded-lg bg-indigo-500 border border-white hover:bg-indigo-800 cursor-pointer ${selectedGifCategory == cat ? "bg-indigo-800" : ""}`}
              onClick={() => setSelectedGifCategory(gifCategories[id])}
            >
              {cat}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-center items-center pt-5 border-t-2 border-white ">
        {searchInput && searchInput.length>0 ? (
          <h2 className="text-center font-semibold text-4xl my-5">
          Search result for '{searchInput}'
        </h2>
        ):
        (
          <h2 className="text-center font-semibold text-4xl my-5">
          Trending {selectedGifCategory}
        </h2>
        )}
        <div className="w-full lg:w-4/5 flex flex-wrap justify-center items-center gap-2">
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
