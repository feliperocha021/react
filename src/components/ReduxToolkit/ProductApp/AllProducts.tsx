import { useGetAllProductQuery } from "../../../features/product/productApi"

const AllProducts = () => {
  const { data, isError, isLoading } = useGetAllProductQuery(undefined);

  if (isLoading) return <h1>Loading...</h1>;
  if (isError) return <h1 className="text-red-500">ERROR!!!</h1>;

  return (
    <div>
      {data?.products.map((p) => (
        <div key={p.id}>
          <h1>{p.title}</h1>
          <p className="mb-4">{p.description}</p>
        </div>
      ))}
    </div>
  )
}

export default AllProducts