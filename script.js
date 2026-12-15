
/* =====================================
   RECIPES FROM HOME
   Main JavaScript File
===================================== */



const recipes = [
    {
        id: 1,
        name: "Mom's Cheesecake",
        category: "Dessert",
        from: "Mom's Kitchen",
        time: "8 hours",
        servings: "8 servings",
        image: "images/Untitled design/Untitled Design.png",
        story: "A classic family dessert made for holidays and special occasions.",
        ingredients: [
            "4 8oz blocks of room tempature creamcheese",
            "1 cup of white sugar",
            "1 tsp of vanilla",
            "4 room temperature eggs",
            "1 stick of melted butter",
            "enough brownsugar",
            "two sleeves of finely crushed graham crackers"
        ],
        instructions: [
            "Preheat the oven to 325°F.",
            "Whip all the creamcheese and white sugar together in a large bowl.",
            "Add eggs one at a time in creamcheese mixture.",
            "Once all combined, add the vanilla and combine one more time.",
            "In a seperate bowl, add the brown sugar and crushed graham crackes.",
            "Once all of that is mixed together, add the butter and combine.",
            "Form the graham cracker crust mixture into the circular pan you will be using, and throw it into the oven for ten minutes - let cool before adding creamcheese mixture.", 
            "After the crust has cooled off, pour the creamcheese mixture into the CIRCULAR pan and cook for a bit over an hour or so until cheesecake is light golden brown on the top.",
            "Make sure you let the cheesecake cool off in the fridge for a minimum of 6 hours before serving."
       
       
        ]
    },
    {
        id: 2,
        name: "Sunday Salmon Dinner",
        category: "Dinner",
        from: "Family Favorite",
        time: "1 hour",
        servings: "4 servings",
        image: "images/Untitled design/3.jpg",
        story: "A comforting meal inspired by the Sunday dinners that bring everyone together around the table.",
        ingredients: [
            "2 large salmon slabs",
            "2 tablespoons olive oil",
            "1 teaspoon garlic powder",
            "1 teaspoon paprika",
            "Salt and pepper",
            "1 teaspoon Italian seasoning"
        ],
        instructions: [
            "Preheat the oven to 400°F.",
            "Place salmon in a baking dish.",
            "Drizzle with olive oil.",
            "Season with garlic, paprika, salt, pepper, and Italian seasoning.",
            "Bake until the salmon reaches 165°F internally.",
            "Allow to rest before serving."
        ]
    },
    {
        id: 3,
        name: "Papa's Favorite Cookies",
        category: "Dessert",
        from: "Papas's Recipe Box",
        time: "One hour",
        servings: "24 cookies",
        image: "images/Untitled design/5.jpg",
        story: "Soft, homemade cookies that are perfect for holidays, family gatherings, or just because.",
        ingredients: [
            "3/4 cup creamy peanut butter",
            "1/2 cup softened butter",
            "1/2 cup white sugar",
            "1/3 cup packed brown sugar",
            "1 large egg",
            "1 teaspoon vanilla",
            "1/2 teaspoon baking soda",
            "1 1/2 cups of flour", 
            "36 chocolate stars"
        ],
        instructions: [
            "Preheat the oven to 375°F, line cookie sheets with parchment paper.",
            "Cream together peanut butter, butter, and sugars until combined.",
            "Mix in eggs and vanilla.",
            "Add flour and baking soda.",
            "Roll dough into 36 1-inch balls, coat in additional white sugar.",
            "Put em' onto a baking sheet.",
            "Bake for 8-10 minutes.", 
            "After they come out of the oven, immediately press a chocolate star into the middle", 
            "Let them cool off, then enjoy!"
        ]
    },
    {
        id: 4,
        name: "Crème brûlée",
        category: "Dessert",
        from: "Hannah's Guilty Pleasure",
        time: "4 hours, 50 minutes",
        servings: "8 servings",
        image: "images/Untitled design/4.jpg",
        story: "A weekend breakfast favorite. Best served warm with butter and maple syrup.",
        ingredients: [
            "8 4oz ramekins",
            "5 egg yolks",
            "3/4 cup white sugar",
            "3 cups heavy whipping cream",
            "1/4 tsp salt",
            "1 1/2 tsp vanilla extract"
        ],
        instructions: [
            "Preheat oven to 325F.",
            "Whisk together egg yolks and 1/2 cup of white sugar. Set aside.",
            "Heat heavy cream in a saucepan over medium heat. As soon as it begins to simmer, remove from heat and stil in the vanilla extract. .",
            "Remove 1/2 cups of the warm heavy cream and slowly mix in the egg yolks. Then add this 1/2 cup cream and yolk mixture to the rest of the warm heavy cream.",
            "Place ramekins into a large baking pan filled with water. Fill ramekins evenly with the custard, and put into oven.",
            "Remove ramekins from oven after about 35 minutes or until the edges are set and the middle jiggles.", 
            "Place in the fridge, covered, for a minimum of four hours.", 
            "When ready to eat, sprinkle white sugar on top and torch until hardened."
        ]
    },
   {
    id: 5,
    name: "Creamy Tomato Soup",
    category: "Dinner",
    from: "Grandma's Kitchen",
    time: "30 minutes",
    servings: "8 servings",
    image: "images/Untitled design/2.jpg",
    story: "A rich, creamy, and comforting tomato soup made with butter, fresh basil, garlic, and Parmesan cheese. Perfect for a cozy evening at home.",
    ingredients: [
        "4 tablespoons unsalted butter",
        "2 yellow onions, finely chopped",
        "3 garlic cloves, minced",
        "2 cans (28 oz each) crushed tomatoes",
        "2 cups chicken stock",
        "1/4 cup fresh chopped basil",
        "1 tablespoon sugar",
        "1/2 teaspoon black pepper",
        "1/2 cup heavy whipping cream",
        "1/3 cup freshly grated Parmesan cheese"
    ],
    instructions: [
        "Melt butter in a large pot over medium heat.",
        "Add chopped onions and sauté for 10-12 minutes until softened and golden.",
        "Add minced garlic and sauté for another minute.",
        "Add crushed tomatoes, chicken stock, fresh basil, sugar, and black pepper. Stir well.",
        "Bring the soup to a boil, then reduce heat, partially cover, and simmer for 10 minutes.",
        "Blend the soup with an immersion blender until smooth, if desired.",
        "Stir in heavy whipping cream and Parmesan cheese.",
        "Return to a simmer, season to taste, and serve warm with extra Parmesan and fresh basil."
    ]
},
    {
        id: 6,
    name: "Chicken Alfredo",
    category: "Dinner",
    from: "Family Recipe Box",
    time: "35 minutes",
    servings: "6 servings",
    image: "images/Untitled design/1.jpg",
    story: "A creamy, comforting pasta dish made with tender chicken, fettuccine noodles, and rich homemade Alfredo sauce. A family favorite that is perfect for dinner.",
    ingredients: [
        "1 lb boneless, skinless chicken breasts",
        "12 oz fettuccine pasta",
        "2 tablespoons olive oil",
        "3 tablespoons butter",
        "3 garlic cloves, minced",
        "2 cups heavy whipping cream",
        "1 1/2 cups freshly grated Parmesan cheese",
        "Salt and pepper to taste",
        "1/2 teaspoon Italian seasoning",
        "Fresh parsley for garnish"
    ],
    instructions: [
        "Cook fettuccine pasta according to package directions. Drain and set aside.",
        "Cut chicken breasts into bite-sized pieces and season with salt, pepper, and Italian seasoning.",
        "Heat olive oil in a large skillet over medium heat.",
        "Add chicken and cook until golden brown and fully cooked.",
        "Remove chicken from the skillet and set aside.",
        "Melt butter in the same skillet and add minced garlic. Cook for about 1 minute.",
        "Pour in heavy whipping cream and bring to a gentle simmer.",
        "Gradually stir in Parmesan cheese until melted and the sauce is smooth.",
        "Add cooked pasta and chicken to the sauce. Toss until everything is evenly coated.",
        "Serve warm topped with fresh parsley and additional Parmesan cheese."
    
        ]
    }
];

// Get saved favorites from LocalStorage
let favorites = JSON.parse(
    localStorage.getItem("familyRecipeFavorites")
) || [];

// Current selected category
let currentCategory = "All";

// Current recipe displayed in the modal
let currentRecipeId = null;

// HTML elements
const recipeGrid = document.getElementById("recipeGrid");
const favoriteGrid = document.getElementById("favoriteGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.getElementById("filterButtons");
const recipeCount = document.getElementById("recipeCount");
const emptyMessage = document.getElementById("emptyMessage");
const favoriteEmpty = document.getElementById("favoriteEmpty");

const modal = document.getElementById("recipeModal");
const modalClose = document.getElementById("modalClose");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");


// Save favorites to LocalStorage
function saveFavorites() {
    localStorage.setItem(
        "familyRecipeFavorites",
        JSON.stringify(favorites)
    );
}


// Create a recipe card
function createRecipeCard(recipe) {
    const isFavorite = favorites.includes(recipe.id);

    return `
        <article class="recipe-card">

            <div class="card-image-container">

                <img
                    src="${recipe.image}"
                    alt="${recipe.name}"
                    class="card-image"
                    loading="lazy"
                >

                <span class="category-label">
                    ${recipe.category}
                </span>

                <button
                    class="favorite-btn ${isFavorite ? "is-favorite" : ""}"
                    data-favorite="${recipe.id}"
                    aria-label="${isFavorite ? "Remove from" : "Add to"} favorites"
                    aria-pressed="${isFavorite}"
                >
                    ${isFavorite ? "♥" : "♡"}
                </button>

            </div>

            <div class="card-content">

                <h3>${recipe.name}</h3>

                <p>⏱ ${recipe.time}</p>

                <p class="card-origin">
                    From: ${recipe.from}
                </p>

                <a href="#" class="view-recipe"
                    data-recipe="${recipe.id}">
                    View Full Recipe →
                </a>

            </div>

        </article>
    `;
}


// Display all recipes  on search and category
function displayRecipes() {
    const searchTerm = searchInput.value.toLowerCase().trim();

    const filteredRecipes = recipes.filter(recipe => {

        const matchesCategory =
            currentCategory === "All" ||
            recipe.category === currentCategory;

        const matchesSearch =
            recipe.name.toLowerCase().includes(searchTerm) ||
            recipe.from.toLowerCase().includes(searchTerm) ||
            recipe.category.toLowerCase().includes(searchTerm) ||
            recipe.story.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesSearch;
    });

    recipeGrid.innerHTML = filteredRecipes
        .map(createRecipeCard)
        .join("");

    recipeCount.textContent =
        `${filteredRecipes.length} recipes`;

    emptyMessage.hidden = filteredRecipes.length !== 0;

    displayFavorites();
}


// Display saved favorite recipes
function displayFavorites() {
    const favoriteRecipes = recipes.filter(recipe =>
        favorites.includes(recipe.id)
    );

    favoriteGrid.innerHTML = favoriteRecipes
        .map(createRecipeCard)
        .join("");

    favoriteEmpty.hidden = favoriteRecipes.length !== 0;
}


// Toggle a recipe favorite
function toggleFavorite(recipeId) {
    if (favorites.includes(recipeId)) {
        favorites = favorites.filter(id => id !== recipeId);
    } else {
        favorites.push(recipeId);
    }

    saveFavorites();
    displayRecipes();

    if (currentRecipeId === recipeId) {
        updateFavoriteButton();
    }
}


// Open recipe details
function openRecipe(recipeId) {
    const recipe = recipes.find(item => item.id === recipeId);

    if (!recipe) return;

    currentRecipeId = recipeId;

    document.getElementById("modalImage").src = recipe.image;
    document.getElementById("modalImage").alt = recipe.name;

    document.getElementById("modalCategory").textContent =
        recipe.category;

    document.getElementById("modalTitle").textContent =
        recipe.name;

    document.getElementById("modalOrigin").textContent =
        `Family recipe from: ${recipe.from}`;

    document.getElementById("modalStory").textContent =
        recipe.story;

    document.getElementById("modalTime").textContent =
        `⏱ ${recipe.time}`;

    document.getElementById("modalServings").textContent =
        `🍽 ${recipe.servings}`;

    const ingredients = document.getElementById("modalIngredients");
    const instructions = document.getElementById("modalInstructions");

    ingredients.innerHTML = recipe.ingredients
        .map(item => `<li>${item}</li>`)
        .join("");

    instructions.innerHTML = recipe.instructions
        .map(item => `<li>${item}</li>`)
        .join("");

    updateFavoriteButton();

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    modalClose.focus();
}


// Update favorite button inside recipe details
function updateFavoriteButton() {
    const button = document.getElementById("modalFavorite");
    const isFavorite = favorites.includes(currentRecipeId);

    button.textContent = isFavorite
        ? "♥ Remove from Favorites"
        : "♡ Save to Favorites";
}


// Close recipe details
function closeRecipe() {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    currentRecipeId = null;
}


// Category filter buttons
filterButtons.addEventListener("click", function(event) {
    const button = event.target.closest(".filter-btn");

    if (!button) return;

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    currentCategory = button.dataset.category;

    displayRecipes();
});


// Search functionality
searchInput.addEventListener("input", displayRecipes);


// Recipe cards and favorite buttons
document.addEventListener("click", function(event) {

    const favoriteButton = event.target.closest("[data-favorite]");

    if (favoriteButton) {
        event.preventDefault();

        const recipeId = Number(favoriteButton.dataset.favorite);
        toggleFavorite(recipeId);
        return;
    }

    const recipeLink = event.target.closest("[data-recipe]");

    if (recipeLink) {
        event.preventDefault();

        const recipeId = Number(recipeLink.dataset.recipe);
        openRecipe(recipeId);
    }
});


// Favorite button inside modal
document.getElementById("modalFavorite")
    .addEventListener("click", function() {

        if (currentRecipeId !== null) {
            toggleFavorite(currentRecipeId);
        }
    });


// Close modal
modalClose.addEventListener("click", closeRecipe);


// Close modal by clicking outside
modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        closeRecipe();
    }
});


// Close modal with Escape key
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && modal.classList.contains("show")) {
        closeRecipe();
    }
});


// Mobile navigation
menuToggle.addEventListener("click", function() {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
});


// Close mobile navigation after selecting a link
navLinks.addEventListener("click", function(event) {
    if (event.target.closest("a")) {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    }
});


// Initialize website
displayRecipes();
