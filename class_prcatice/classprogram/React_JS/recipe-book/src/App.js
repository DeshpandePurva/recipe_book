import React, { useState } from "react";
import "./App.css";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [title, setTitle] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");

  const addRecipe = (e) => {
    e.preventDefault();
    if (!title || !ingredients || !instructions) return;
    const newRecipe = {
      id: Date.now(),
      title,
      ingredients,
      instructions,
    };
    setRecipes([...recipes, newRecipe]);
    setTitle("");
    setIngredients("");
    setInstructions("");
  };

  const deleteRecipe = (id) => {
    setRecipes(recipes.filter((r) => r.id !== id));
  };

  return (
    <div className="app">
      <div className="container">
        <h1>📒 Recipe Book</h1>
        <form className="recipe-form" onSubmit={addRecipe}>
          <input
            type="text"
            placeholder="Recipe Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            placeholder="Ingredients"
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
          />
          <textarea
            placeholder="Instructions"
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
          />
          <button type="submit">➕ Add Recipe</button>
        </form>

        <h2>📖 All Recipes</h2>
        {recipes.length === 0 ? (
          <p>No recipes yet. Add one above!</p>
        ) : (
          <div className="recipes-list">
            {recipes.map((recipe) => (
              <div className="recipe-card" key={recipe.id}>
                <h3>{recipe.title}</h3>
                <p>
                  <strong>Ingredients:</strong> {recipe.ingredients}
                </p>
                <p>
                  <strong>Instructions:</strong> {recipe.instructions}
                </p>
                <button onClick={() => deleteRecipe(recipe.id)}>❌ Delete</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
