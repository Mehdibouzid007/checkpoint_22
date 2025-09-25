import React from "react";
import "./FilterTitle.css";

function FilterTitle({ titleFilter, onTitleFilterChange }) {
	const handleChange = (e) => {
		onTitleFilterChange(e.target.value);
	};

	return (
		<div className="filter-title">
			<label htmlFor="titleFilter">Title:</label>
			<input
				id="titleFilter"
				type="text"
				value={titleFilter}
				onChange={handleChange}
				placeholder="Search by title"
			/>
		</div>
	);
}

export default FilterTitle;



