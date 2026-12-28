import btnSearch from "../../Assets/SVG/btnSearch.svg";
import btnFilter from "../../Assets/SVG/btnFilter.svg";
import btnGroupBy from "../../Assets/SVG/btnGroupBy.svg";
import btnFavorite from "../../Assets/SVG/btnFavorite.svg";
import btnMarkSearch from "../../Assets/SVG/btnCloseMarkSearch.svg";
import { useState, useEffect, useRef } from "react";
import "./search.css";

function Search({ actDropdown, actDropdownOutside }) {
  const [dropdownSearch, setDropdown] = useState(null);
  return (
    <div className="body-search">
      <div className="search">
        <div className="search-tags">
          <span className="markSearch">
            <img src={btnFilter} alt="" className="markSearch1" />
            <span>Filter</span>
            <img src={btnMarkSearch} alt="" />
          </span>

          <span className="markSearch">
            <img src={btnGroupBy} alt="" className="markSearch1" />
            <span>Group by</span>
            <img src={btnMarkSearch} alt="" />
          </span>

          <span className="markSearch">
            <img src={btnFavorite} alt="" className="markSearch1" />
            <span>Favorite</span>
            <img src={btnMarkSearch} alt="" />
          </span>
        </div>
        <input type="text" placeholder="Search..." />

        <button className="btn-icon">
          <img src={btnSearch} alt="search" />
        </button>
      </div>

      <div className="action-search">
        <div className="btn-action-search">
          <div className="dropdown-wrapper">
            <img
              className={`filter${
                dropdownSearch === "tesFilter" ? "-active" : ""
              }`}
              src={btnFilter}
              alt=""
            />
            <div className="tooltip-filter">Filter</div>
            {dropdownSearch === "tesFilter" && (
              <div className="dropdown-filter">ini filter</div>
            )}
          </div>

          <div className="dropdown-wrapper">
            <img
              className={`groupBy${
                dropdownSearch === "tesGroupBy" ? "-active" : ""
              }`}
              src={btnGroupBy}
              alt=""
            />
            <div className="tooltip-groupBy">Group By</div>
            {dropdownSearch === "tesGroupBy" && (
              <div className="dropdown-groupBy">ini groupBy</div>
            )}
          </div>

          <div className="dropdown-wrapper">
            <img
              className={`favorites${
                dropdownSearch === "tesFavorites" ? "-active" : ""
              }`}
              src={btnFavorite}
              alt=""
            />
            <div className="tooltip-favorites">Favorites</div>
            {dropdownSearch === "tesFavorites" && (
              <div className="dropdown-favorites">ini favorites</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Search;
