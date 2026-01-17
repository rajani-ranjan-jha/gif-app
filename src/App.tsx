import { useEffect, useState } from "react";
import "./App.css";
import { getGIF } from "./action";
import GIFcard from "./GIFcard";

function App() {
  type GifType = {
    title: string;
    type: string;
    url: string;
    embed_url: string;
    bitly_url?: string;
    bitly_gif_url?: string;
    // add other properties if needed
  };

  const [gif, setGif] = useState<GifType[]>([]);

  useEffect(() => {
    async function FetchData() {
      const data = await getGIF();
      setGif(data.slice(0,10));
      console.log(data);
    }
    FetchData()
  }, []);

  return (
    <>
      <div>
        {gif.length > 0 ? (
          gif.map((g: GifType, i: number) => (
            <GIFcard id={i} title={g.title} type={g.type} url={g.embed_url} />
          ))
        ) : (
          <span>No data found!</span>
        )}
      </div>
    </>
  );
}

export default App;
