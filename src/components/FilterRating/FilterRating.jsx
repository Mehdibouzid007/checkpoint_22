import React from "react";
import "./FilterRating.css";

function FilterRating({ ratingFilter, onRatingFilterChange }) {
	const handleChange = (e) => {
		const value = e.target.value === "" ? "" : Number(e.target.value);
		onRatingFilterChange(value);
	};

	return (
		<div className="filter-rating">
			<label htmlFor="ratingFilter">Min Rating:</label>
			<input
				id="ratingFilter"
				type="number"
				min="0"
				max="10"
				step="0.1"
				value={ratingFilter}
				onChange={handleChange}
				placeholder="e.g., 7"
			/>
		</div>
	);
}

export default FilterRating;



