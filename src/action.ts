const API_KEY = import.meta.env.VITE_GIPHY_KEY

export async function getGIF(type: string) {
    const res = await fetch(`https://api.giphy.com/v1/${type.toLowerCase()}/trending?api_key=${API_KEY}`)
    // const res = await fetch(`https://api.giphy.com/v2/emoji?api_key=${API_KEY}`)
    const data = await res.json()
    // console.log(data)
    return data.data
}

export async function searchGIF(query: string, type: string) {
    const res = await fetch(`https://api.giphy.com/v1/${type.toLowerCase()}/search?q=${query}&api_key=${API_KEY}`)
    const data = await res.json()
    // console.log(data)
    return data.data
}

export async function getTrendingSearchTerms() {
    const res = await fetch(`https://api.giphy.com/v1/trending/searches?api_key=${API_KEY}`)
    const data = await res.json()
    // console.log(data)
    return data.data
}

export async function getSearchSuggestions(term: string) {
    const res = await fetch(`https://api.giphy.com/v1/tags/related/${term}?api_key=${API_KEY}`)
    const data = await res.json()
    return data.data
}