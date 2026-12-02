import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaSearch } from "react-icons/fa";

import Container from "../../../components/common/Container/Container";
import EmptyState from "../../../components/common/EmptyState/EmptyState";
import ErrorState from "../../../components/common/ErrorState/ErrorState";
import Skeleton from "../../../components/common/Skeleton/Skeleton";
import FoodCard from "../../../components/public/FoodCard/FoodCard";

import { addCartItem } from "../../../redux/thunks/public/cart.thunk";
import { searchFoods } from "../../../redux/thunks/public/food.thunk";

const Search = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q")?.trim() || "";

  const [page, setPage] = useState(1);
  const PAGE_SIZE = 20;

  // =========================
  // REDUX STATE
  // =========================
  const {
    searchResults = [],
    searchLoading,
    searchError,
  } = useSelector((state) => state.publicFood);

  // =========================
  // FETCH SEARCH RESULTS
  // =========================
  useEffect(() => {
    dispatch(
      searchFoods({
        search: query,
        limit: PAGE_SIZE,
        offset: (page - 1) * PAGE_SIZE,
      })
    );
  }, [dispatch, query, page]);

  useEffect(() => {
    setPage(1);
  }, [query]);

  // =========================
  // HANDLERS
  // =========================
  const handleAddToCart = async (food) => {
    try {
      await dispatch(
        addCartItem({
          foodSlug: food.slug,
          quantity: 1,
        })
      ).unwrap();
    } catch (err) {
      console.error("ADD CART ERROR:", err);
    }
  };

  const handleFoodClick = (event, food) => {
    if (event.target.closest("button, a")) return;
    navigate(`/foods/${food.slug}`);
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#fffaf5]">
      {/* COMPACT PAGE HEADER */}
      <section className="relative overflow-hidden border-b border-orange-100 bg-white">
        <div className="pointer-events-none absolute -left-28 top-0 h-48 w-48 rounded-full bg-orange-300/15 blur-[80px]" />
        <div className="pointer-events-none absolute -right-28 bottom-0 h-48 w-48 rounded-full bg-rose-300/15 blur-[80px]" />

        <Container>
          <div className="relative z-10 py-5 sm:py-6">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-[11px] font-black uppercase tracking-[0.14em] text-orange-600">
              <FaSearch className="h-2.5 w-2.5" />
              Search results
            </div>

            <div className="mt-2.5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <h1 className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                  {query ? (
                    <>
                      Results for{" "}
                      <span className="bg-gradient-to-r from-orange-500 to-rose-500 bg-clip-text text-transparent">
                        “{query}”
                      </span>
                    </>
                  ) : (
                    <span className="bg-gradient-to-r from-orange-500 to-rose-500 bg-clip-text text-transparent">
                      Explore All Foods
                    </span>
                  )}
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                  {query
                    ? "Explore matching dishes from your search."
                    : "Browse all available dishes across restaurants."}
                </p>
              </div>

              {!searchLoading && !searchError && (
                <div className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600">
                  <span className="font-black text-slate-950">
                    {searchResults.length}
                  </span>
                  result{searchResults.length !== 1 ? "s" : ""} on this page
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* RESULTS SECTION */}
      <section className="py-6 sm:py-8">
        <Container>
          {/* LOADING SKELETONS */}
          {searchLoading && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <Skeleton
                  key={index}
                  width="w-full"
                  height="h-[390px]"
                  rounded="rounded-[1.75rem]"
                />
              ))}
            </div>
          )}

          {/* ERROR STATE */}
          {!searchLoading && searchError && (
            <ErrorState
              title="Search failed"
              description={
                typeof searchError === "string"
                  ? searchError
                  : "Something went wrong while searching."
              }
            />
          )}

          {/* NO RESULTS */}
          {!searchLoading && !searchError && searchResults.length === 0 && (
            <EmptyState
              icon={FaSearch}
              title={query ? `No results for "${query}"` : "No foods available"}
              description="Try searching with another food name or category."
            />
          )}

          {/* FOOD RESULTS GRID + BOTTOM RIGHT PAGINATION */}
          {!searchLoading && !searchError && searchResults.length > 0 && (
            <>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {searchResults.map((food) => (
                  <div
                    key={food.slug}
                    onClick={(event) => handleFoodClick(event, food)}
                    className="cursor-pointer"
                  >
                    <FoodCard food={food} onAddToCart={handleAddToCart} />
                  </div>
                ))}
              </div>

              {/* PAGINATION (Bottom Right) */}
              <div className="mt-8 flex items-center justify-end gap-3 border-t border-orange-100 pt-5">
                <button
                  type="button"
                  disabled={page === 1}
                  onClick={() => handlePageChange(page - 1)}
                  className="rounded-xl border border-orange-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-orange-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>

                <span className="rounded-lg bg-orange-50 px-3 py-1.5 text-sm font-bold text-orange-600">
                  Page {page}
                </span>

                <button
                  type="button"
                  disabled={searchResults.length < PAGE_SIZE}
                  onClick={() => handlePageChange(page + 1)}
                  className="rounded-xl bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </>
          )}
        </Container>
      </section>
    </div>
  );
};

export default Search;