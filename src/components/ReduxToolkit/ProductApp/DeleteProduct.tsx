import { useDeleteProductMutation } from "../../../features/product/productApi";

interface DeleteProductProps {
  productId: number;
}

const DeleteProduct = ({ productId }: DeleteProductProps) => {
  const [deleteProduct, {data, isError, isLoading }] = useDeleteProductMutation();

  if (isError) return <h1>ERROR</h1>
  if (isLoading) return <h1>Loading...</h1>

  const handleDeleteProduct = async () => {
    try {
      await deleteProduct(productId);
    } catch(err) {
      console.error("Error deleting", err)
    }
  }

  return (
    <div>
      <p>{data?.title ? `${data.title} successfully deleted` : ""}</p>
      <button onClick={handleDeleteProduct}>Delete Product</button>
    </div>
  )
}

export default DeleteProduct