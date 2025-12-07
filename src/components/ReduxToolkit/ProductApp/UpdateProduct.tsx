import { useUpdateProductMutation } from "../../../features/product/productApi"

interface UpdaetProductProps {
  productId: number
}

const UpdateProduct = ({ productId }: UpdaetProductProps) => {
  const [updateProduct, {data, isError, isLoading }] = useUpdateProductMutation();

  if (isError) return <h1>ERROR</h1>
  if (isLoading) return <h1>Loading...</h1>

  const handleUpdateProduct = async () => {
    try {
      const updatedProductData = {
        title: "Title updated",
      };
      await updateProduct({ id: productId, updatedProduct: updatedProductData });
    } catch (error) {
      console.error("Error adding new product:", error)
    }
  }

  return (
    <div>
      <p>{data?.id}</p>
      <p>{data?.title}</p>
      <p>{data?.description}</p>
      <button onClick={handleUpdateProduct}>Update Product</button>
    </div>
  )
}

export default UpdateProduct
