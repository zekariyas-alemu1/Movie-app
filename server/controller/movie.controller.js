// In-memory array acting as our database
export let movies = [
    {
        id: "1",
        title: "Inception",
        description: "A thief who steals corporate secrets through the use of dream-sharing technology.",
        genre: ["Action", "Sci-Fi"],
        release_year: 2010,
        duration: 148,
        rating: 8.8,
        language: "English",
        director: "Christopher Nolan",
        cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt"],
        poster_image: "https://example.com/inception.jpg",
        trailer_url: "https://youtube.com/example"
    },
    {
        id: "2",
        title: "The Dark Knight",
        description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham.",
        genre: ["Action", "Crime", "Drama"],
        release_year: 2008,
        duration: 152,
        rating: 9.0,
        language: "English",
        director: "Christopher Nolan",
        cast: ["Christian Bale", "Heath Ledger"],
        poster_image: "https://example.com/darkknight.jpg",
        trailer_url: "https://youtube.com/example"
    }
];
export const createMovie = (req, res) => {
    try {
        const { title, description, genre, release_year, duration, rating, director } = req.body;

        if (!title || !description || !genre || !release_year || !duration || !director) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        const newMovie = {
            id: Date.now().toString(), // Mock database ID
            title,
            description,
            genre: Array.isArray(genre) ? genre : [genre],
            release_year: Number(release_year),
            duration: Number(duration),
            rating: rating ? Number(rating) : 0,
            language: req.body.language || "English",
            director,
            cast: req.body.cast || [],
            poster_image: req.body.poster_image || "",
            trailer_url: req.body.trailer_url || ""
        };

        movies.push(newMovie);
        res.status(201).json(newMovie);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
