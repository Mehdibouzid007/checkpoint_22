import React, { useMemo, useState } from "react";
import FilterTitle from "./FilterTitle/FilterTitle";
import FilterRating from "./FilterRating/FilterRating";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function MoviesList() {
	const [movies] = useState([
		{ title: "Inception", rating: 8.8 },
		{ title: "The Dark Knight", rating: 9.0 },
		{ title: "Interstellar", rating: 8.6 },
		{ title: "Parasite", rating: 8.6 },
		{ title: "The Godfather", rating: 9.2 },
	]);

	const [titleFilter, setTitleFilter] = useState("");
	const [ratingFilter, setRatingFilter] = useState("");

	const filteredMovies = useMemo(() => {
		const normalizedTitle = titleFilter.trim().toLowerCase();
		const minRating = ratingFilter === "" ? -Infinity : Number(ratingFilter);

		return movies.filter((m) => {
			const matchesTitle = normalizedTitle === ""
				? true
				: m.title.toLowerCase().includes(normalizedTitle);
			const matchesRating = typeof minRating === "number" ? m.rating >= minRating : true;
			return matchesTitle && matchesRating;
		});
	}, [movies, titleFilter, ratingFilter]);

	return (
		<div>
			<h2>Movies</h2>
			<FilterTitle
				titleFilter={titleFilter}
				onTitleFilterChange={setTitleFilter}
			/>
			<FilterRating
				ratingFilter={ratingFilter}
				onRatingFilterChange={setRatingFilter}
			/>

			<ul>
				{filteredMovies.map((movie, idx) => (
					<li key={idx}>
						{movie.title} — {movie.rating}
					</li>
				))}
			</ul>
		</div>
	);
}

export default MoviesList;


