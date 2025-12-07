import { useAddNewProductMutation } from "../../../features/product/productApi"

const AddNewProduct = () => {
  const [addNewProduct, {data, isError, isLoading }] = useAddNewProductMutation();

  if (isError) return <h1>ERROR</h1>
  if (isLoading) return <h1>Loading...</h1>

  const handleAddProduct = async () => {
    try {
      const newProduct = {
        title: "Amazing T-Shirt",
        description: "This is amazing t0shirt"
      };
      await addNewProduct(newProduct);
    } catch (error) {
      console.error("Error adding new product:", error)
    }
  }

  return (
    <div>
      <p>{data?.id}</p>
      <p>{data?.title}</p>
      <p>{data?.description}</p>
      <button onClick={handleAddProduct}>Add New Product</button>
    </div>
  )
}

export default AddNewProduct