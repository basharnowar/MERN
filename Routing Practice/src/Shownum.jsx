import { useParams } from "react-router"

const Shownum = () => {
    const { id } = useParams();

  return (
    <>
    <h1>{isNaN(id) ? `your word is: ${id}`: `${id}`}</h1>
    </>
  )
}

export default Shownum