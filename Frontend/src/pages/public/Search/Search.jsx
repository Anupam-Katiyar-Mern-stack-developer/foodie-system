import { useEffect } from "react";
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
        if (!query) return;

        dispatch(
            searchFoods({
                search: query,
                limit: 20,
                offset: 0,
            })
        );
    }, [dispatch, query]);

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

    // =========================
    // NO QUERY STATE
    // =========================
    if (!query) {
        return (
            <div className="min-h-[65vh] bg-[#fffaf5] py-14">
                <Container>
                    <EmptyState
                        icon={FaSearch}
                        title="Search for something delicious"
                        description="Use the search box in the navbar to find your favorite food."
                    />
                </Container>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#fffaf5]">
            {/* PAGE HEADER */}
            <section className="relative overflow-hidden border-b border-orange-100 bg-white">
                <div className="pointer-events-none absolute -left-28 top-0 h-64 w-64 rounded-full bg-orange-300/15 blur-[90px]" />
                <div className="pointer-events-none absolute -right-28 bottom-0 h-64 w-64 rounded-full bg-rose-300/15 blur-[90px]" />

                <Container>
                    <div className="relative z-10 py-10 sm:py-12 lg:py-14">
                        <div className="max-w-3xl">
                            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-2 text-xs font-black uppercase tracking-[0.14em] text-orange-600">
                                <FaSearch className="h-3 w-3" />
                                Search results
                            </div>

                            <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                                Results for{" "}
                                <span className="bg-gradient-to-r from-orange-500 to-rose-500 bg-clip-text text-transparent">
                                    “{query}”
                                </span>
                            </h1>

                            <p className="mt-3 text-sm leading-7 text-slate-500 sm:text-base">
                                Explore matching dishes from your search.
                            </p>

                            {!searchLoading && !searchError && (
                                <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-500 shadow-sm">
                                    <span className="font-black text-slate-950">
                                        {searchResults.length}
                                    </span>
                                    result{searchResults.length !== 1 ? "s" : ""} found
                                </div>
                            )}
                        </div>
                    </div>
                </Container>
            </section>

            {/* RESULTS SECTION */}
            <section className="py-8 sm:py-10 lg:py-12">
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
                            title={`No results for "${query}"`}
                            description="Try searching with another food name or category."
                        />
                    )}

                    {/* FOOD RESULTS GRID */}
                    {!searchLoading && !searchError && searchResults.length > 0 && (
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
                    )}
                </Container>
            </section>
        </div>
    );
};

export default Search;