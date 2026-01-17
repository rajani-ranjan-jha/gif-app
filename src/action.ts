const API_KEY = import.meta.env.VITE_API_KEY

export async function getGIF(){
    const res = await fetch(`https://api.giphy.com/v1/gifs/trending?api_key=${API_KEY}`)
    const data = await res.json()
    // console.log(data)
    return data.data
}