export default function Post() {
  return (
    <>
      <div>
        <div>obj.date</div>
        <div>{obj.name}</div>
        <h1>{obj.title}</h1>
        <div>{obj.from} to {obj.to}</div>
        <p>{obj.description}</p>
      </div>
    </>
  )
}
