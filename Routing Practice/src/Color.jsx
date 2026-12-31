import { useParams } from "react-router"

const Color = () => {
    const {hello, word, bgColor} = useParams();
  return (
    <>
    <h1 style={{color: word, backgroundColor: bgColor}}>{hello}</h1>
    </>
  )
}

export default Color