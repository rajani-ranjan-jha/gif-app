

const GIFcard = ({id, title, type, url}:{id: number | string, title: string, type?: string, url: string}) => {
  return (
    <div key={id}>
      <h1>{title}</h1>
      {/* <img src={url} alt={title} /> */}
      <video src={url} title={title}></video>
      <span>Type: {type || 'Null'}</span>
    </div>
  )
}

export default GIFcard
