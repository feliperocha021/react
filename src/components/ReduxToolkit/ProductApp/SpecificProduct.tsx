import { useGetProductByIdQuery } from "../../../features/product/productApi"

const SpecificProduct = () => {
  const { data, isError, isLoading } = useGetProductByIdQuery(10)
  
  if(isLoading) return <h1>Loading...</h1>
  if(isError) return <h1>ERROR!</h1>

  return (
    <div>
      <p>{data?.title}</p>
      <p>{data?.category}</p>
      <p>{data?.price}</p>
    </div>
  )
}

export default SpecificProduct