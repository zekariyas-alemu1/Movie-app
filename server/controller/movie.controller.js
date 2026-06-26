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
        const JUNE_25_2026 = new Date('2026-06-25T00:00:00Z').getTime();
        const customId = Math.floor((Date.now() - JUNE_25_2026) / 1000).toString();
        const newMovie = {
            id: customId,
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
export const getMovieById = (req, res) => {
    try {
        const movie = movies.find(m => m.id === req.params.id);
        if (!movie) {
            return res.status(404).json({ message: "Movie not found" });
        }
        res.status(200).json(movie);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
export const updateMovie = (req, res) => {
    try {
        const index = movies.findIndex(m => m.id === req.params.id);
        if (index === -1) {
            return res.status(404).json({ message: "Movie not found" });
        }

        // Update only updated fields, keep original ones if not supplied
        movies[index] = {
            ...movies[index],
            ...req.body,
            id: movies[index].id // Ensure ID remains immutable
        };

        res.status(200).json(movies[index]);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteMovie = (req, res) => {
    try {
        const index = movies.findIndex(m => m.id === req.params.id);
        if (index === -1) {
            return res.status(404).json({ message: "Movie not found" });
        }

        movies = movies.filter(m => m.id !== req.params.id);
        res.status(200).json({ message: "Movie deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
export const getMovies = (req, res) => {
    try {
        let result = [...movies];
        const { search, genre, release_year, rating, sortBy } = req.query;


        if (search) {
            result = result.filter(m => m.title.toLowerCase().includes(search.toLowerCase()));
        }


        if (genre) {
            result = result.filter(m =>
                m.genre.some(g => g.toLowerCase() === genre.toLowerCase())
            );
        }


        if (release_year) {
            result = result.filter(m => m.release_year === Number(release_year));
        }


        if (rating) {
            result = result.filter(m => m.rating >= Number(rating));
        }

        if (sortBy === 'alphabetical') {
            result.sort((a, b) => a.title.localeCompare(b.title));
        } else if (sortBy === 'popularity') {
            result.sort((a, b) => b.rating - a.rating);
        }

        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


