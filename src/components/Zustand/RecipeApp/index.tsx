import { useState } from "react"
import { useRecipeStore, type Recipe } from "../../../store/useRecipeStrore"
import { useFieldArray, useForm } from "react-hook-form"

const generateId = () => Date.now()

const RecipeApp = () => {
  const { recipes, addRecipe, removeRecipe, updateRecipe } = useRecipeStore(state => state)

  const [editingRecipe, setEditingRecipe] = useState<Recipe | null>(null);

  const { register, handleSubmit, control, reset, formState: { errors } } = useForm<Omit<Recipe, "id">>({
    defaultValues: {
      name: "",
      ingredients: [],
      instructions: "",
    }
  })

  const { fields, append, remove } = useFieldArray<Omit<Recipe, "id">>({
    control,
    name: "ingredients",
  });

  const onSubmit = (data: Omit<Recipe, "id">) => {
    addRecipe({...data, id: generateId() })
    reset({
      name: "",
      ingredients: [],
      instructions: "",
    })
  }

  const handleEditRecipe = (recipe: Recipe) => {
    setEditingRecipe(recipe);
    reset({
      name: recipe.name,
      ingredients: recipe.ingredients,
      instructions: recipe.instructions,
    })
  }

  const handleUpdateRecipe = (data: Omit<Recipe, "id">) => {
    if (editingRecipe) {
      updateRecipe({...editingRecipe, ...data})
      setEditingRecipe(null);
      reset({
        name: "",
        ingredients: [],
        instructions: "",
      })
    }
  }

  const handleCanceledit = () => {
    setEditingRecipe(null);
    reset({
      name: "",
      ingredients: [],
      instructions: "",
    });
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-100">
      <div className="bg-white p-6 rounded-lg m-full w-2xl">
        <h1 className="text-3xl font-bold mb-6 text-center text-green-800">
          Recipe Book
        </h1>
        <form
          className="space-y-4 mb-6"
          onSubmit={editingRecipe ? handleSubmit(handleUpdateRecipe) : handleSubmit(onSubmit)}
        >
          <div>
          <input
              className="w-full px-4 py-2 border rounded-lg border-gray-300
              focus:outline-none focus:ring-2 focus:ring-green-500"
              type="text"
              placeholder="Name"
              {...register("name", {
                required: "Name is required"
              })}
            />
            {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
          </div>

          {fields.map((field, index) => (
            <div
              className="flex gap-1"
              key={field.id}
            >
              <div className="flex flex-col w-full">
                <input
                  className="w-full px-4 py-2 border rounded-lg border-gray-300
                  focus:outline-none focus:ring-2 focus:ring-green-500"
                  type="text"
                  placeholder={`Ingredient ${index + 1}`}
                  {...register(`ingredients.${index}.value`, {
                    required: "Ingredient is required"
                  })}
                />
                {errors.ingredients?.[index]?.value && <p className="text-red-500 text-sm">{errors.ingredients[index].value?.message}</p>}
              </div>

              <div>
                <button
                  className="border rounded-lg p-1 bg-green-500 text-white"
                  type="button"
                  onClick={() => remove(index)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <button
            className="border rounded-lg p-1 bg-green-500 text-white"
            type="button"
            onClick={() => append({ value: "" })}
          >
            Add Ingredient
          </button>

          <div>
            <textarea
              className="w-full px-4 py-2 border rounded-lg border-gray-300
              focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Instructions"
              {...register("instructions", {
                required: "Instructions is required"
              })}
            >
            </textarea>
            {errors.instructions && <p className="text-red-500 text-sm">{errors.instructions.message}</p>}
          </div>
          <div>
            {editingRecipe ? (
              <div className="flex justify-between">
                <button
                  className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600
                  focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  type="submit"
                >
                  Update Recipe
                </button>

                <button
                  className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600
                  focus:outline-none focus:ring-2 focus:ring-gray-500"
                  onClick={handleCanceledit}
                  type="button"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <>
                <button
                  className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600
                  focus:outline-none focus:ring-2 focus:ring-green-500"
                  type="submit"
                >
                  Add Recipe
                </button>
              </>
            )}
          </div>
        </form>
        <ul className="space-y-4">
          {recipes.map((recipe) => (
            <li
              className="p-4 bg-green-50 rounded-lg shadow-sm"
              key={recipe.id}
            >
              <h2 className="text-xl font-semibold text-green-900 mb-2">
                {recipe.name}
              </h2>
              <p className="text-gray-700 mb-2">
                <strong>Ingredients</strong> {recipe.ingredients.map(i => i.value).join(", ")}
              </p>
              <p className="text-gray-700 mb-4">
                <strong>Instructions:</strong> {recipe.instructions}
              </p>
              <div className="flex justify-between">
                <button 
                  className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600
                  focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  onClick={() => handleEditRecipe(recipe)}
                  type="button"
                >
                  Edit
                </button>

                <button
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600
                  focus:outline-none focus:ring-2 focus:ring-red-500"
                  onClick={() => removeRecipe(recipe.id)}
                  type="button"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default RecipeApp