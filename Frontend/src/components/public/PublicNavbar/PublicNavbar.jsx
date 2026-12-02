import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  ChefHat,
  ChevronDown,
  LogOut,
  MapPin,
  MapPinned,
  Menu,
  PackageOpen,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";

import OptimizedImage from "../../common/OptimizedImage/OptimizedImage";
import Container from "../../common/Container/Container";
import Drawer from "../../common/Drawer/Drawer";
import Dropdown from "../../common/Dropdown/Dropdown";
import Avatar from "../../common/Avatar/Avatar";
import Button from "../../common/Button/Button";
import { publicNavigation } from "../../../data/public/navigation";

const PublicNavbar = ({
  user = null,
  cartCount = 0,
  locationLabel = "Choose delivery location",
  onLogout,
}) => {
  const { settings } = useSelector((state) => state.siteSettings);
  const navigate = useNavigate();
  const location = useLocation();

  // =========================
  // STATES & REFS
  // =========================
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [deliveryLocation, setDeliveryLocation] = useState(locationLabel);
  const [locationLoading, setLocationLoading] = useState(false);
  const [locationCoords, setLocationCoords] = useState(null);
  const [tabletSearchOpen, setTabletSearchOpen] = useState(false);

  const tabletSearchRef = useRef(null);
  const tabletSearchInputRef = useRef(null);
  const isAuthenticated = Boolean(user);

  // =========================
  // SEARCH & DEBOUNCE EFFECTS
  // =========================
  // 1. User ke type rukne ke 400ms baad debouncedSearch update karo
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 400);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // 2. Sirf debouncedSearch badalne par /search par navigate karo
  useEffect(() => {
    const query = debouncedSearch.trim();
    const currentQuery = new URLSearchParams(location.search).get("q") || "";

    if (!query) {
      if (location.pathname === "/search" && currentQuery) {
        navigate("/search", { replace: true });
      }
      return;
    }

    if (location.pathname === "/search" && currentQuery === query) {
      return;
    }

    navigate(`/search?q=${encodeURIComponent(query)}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  // 3. URL sync: /search par ho toh query sync rakho, kisi aur page par jao toh clear karo
  useEffect(() => {
    if (location.pathname === "/search") {
      const query = new URLSearchParams(location.search).get("q") || "";
      setSearchQuery(query);
      setDebouncedSearch(query);
    } else {
      setSearchQuery("");
      setDebouncedSearch("");
    }
  }, [location.pathname, location.search]);

  // =========================
  // TABLET SEARCH UI EFFECTS
  // =========================
  useEffect(() => {
    if (!tabletSearchOpen) return;
    const timer = setTimeout(() => {
      tabletSearchInputRef.current?.focus();
    }, 100);
    return () => clearTimeout(timer);
  }, [tabletSearchOpen]);

  useEffect(() => {
    if (!tabletSearchOpen) return;
    const handleOutsideClick = (event) => {
      if (
        tabletSearchRef.current &&
        !tabletSearchRef.current.contains(event.target)
      ) {
        setTabletSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [tabletSearchOpen]);

  useEffect(() => {
    if (!tabletSearchOpen) return;
    const handleEscape = (event) => {
      if (event.key === "Escape") setTabletSearchOpen(false);
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [tabletSearchOpen]);

  // =========================
  // GEOLOCATION
  // =========================
  const detectCurrentLocation = () => {
    if (!navigator.geolocation) {
      setDeliveryLocation("Choose delivery location");
      return;
    }

    setLocationLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          setLocationCoords({ latitude, longitude });

          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
          );
          if (!response.ok) throw new Error("Unable to detect address");

          const data = await response.json();
          const address = data?.address || {};

          const area =
            address.suburb ||
            address.neighbourhood ||
            address.city_district ||
            address.village ||
            address.town;
          const city =
            address.city || address.town || address.village || address.county;
          const state = address.state;

          const locationText = [area, city, state]
            .filter(Boolean)
            .filter((value, index, array) => array.indexOf(value) === index)
            .join(", ");

          const finalLocation =
            locationText || data?.display_name || "Current location";

          setDeliveryLocation(finalLocation);
          localStorage.setItem(
            "deliveryLocation",
            JSON.stringify({ label: finalLocation, latitude, longitude })
          );
        } catch (error) {
          console.error("LOCATION ERROR:", error);
          setDeliveryLocation("Choose delivery location");
        } finally {
          setLocationLoading(false);
        }
      },
      (error) => {
        console.error("GEOLOCATION ERROR:", error);
        setLocationLoading(false);
        setDeliveryLocation(
          error.code === error.PERMISSION_DENIED
            ? "Location permission denied"
            : "Choose delivery location"
        );
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  };

  useEffect(() => {
    const savedLocation = localStorage.getItem("deliveryLocation");
    if (savedLocation) {
      try {
        const parsed = JSON.parse(savedLocation);
        if (parsed?.label) {
          setDeliveryLocation(parsed.label);
          setLocationCoords({
            latitude: parsed.latitude,
            longitude: parsed.longitude,
          });
        }
      } catch {
        localStorage.removeItem("deliveryLocation");
      }
    }
    detectCurrentLocation();
  }, []);

  // =========================
  // HANDLERS
  // =========================
  const closeMobileMenu = () => setMobileMenuOpen(false);

  const handleNavigate = (path) => {
    navigate(path);
    closeMobileMenu();
  };

  const handleLogout = () => {
    closeMobileMenu();
    onLogout?.();
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;

    setDebouncedSearch(query);
    navigate(`/search?q=${encodeURIComponent(query)}`);
    setTabletSearchOpen(false);
    closeMobileMenu();
  };

  return (
    <>
      {/* =========================
          NAVBAR
      ========================== */}
      <header className="sticky top-0 z-40 border-b border-[#e6e4da] bg-[#faf9f6]/95 backdrop-blur-xl">
        {/* Premium Top Accent */}
        <div className="h-1 w-full bg-gradient-to-r from-[#63764b] via-[#ad9c75] to-[#d6c9ab]" />

        <Container>
          {/* MAIN NAVBAR ROW */}
          <div className="flex min-h-[64px] items-center justify-between gap-2 sm:min-h-[70px] md:gap-3">
            {/* LEFT SIDE */}
            <div className="flex min-w-0 items-center gap-2.5 md:gap-4 lg:gap-5 xl:gap-6">
              {/* Logo */}
              <Link
                to="/"
                aria-label={`${settings.siteName} home`}
                className="flex shrink-0 items-center gap-2 rounded-xl focus-visible:outline-orange-500 sm:gap-2.5"
              >
                {settings.logo ? (
                  <OptimizedImage
                    src={settings.logo}
                    alt={settings.siteName}
                    objectFit="contain"
                    wrapperClassName="h-10 w-10 bg-transparent md:h-12 md:w-12"
                    className="h-10 w-10 md:h-12 md:w-12"
                  />
                ) : (
                  <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-orange-500 text-white sm:h-10 sm:w-10 md:h-11 md:w-11">
                    <ChefHat
                      className="h-5 w-5 md:h-6 md:w-6"
                      aria-hidden="true"
                    />
                  </span>
                )}
                <span className="text-lg font-black tracking-tight text-slate-950 sm:text-xl md:text-2xl">
                  {settings.siteName}
                  <span className="text-orange-500">.</span>
                </span>
              </Link>

              {/* Location Button (LG+) */}
              <button
                type="button"
                onClick={detectCurrentLocation}
                className="hidden max-w-[170px] items-center gap-2 rounded-xl px-2.5 py-2 text-left transition hover:bg-orange-50 lg:flex xl:max-w-[200px]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                  <MapPin className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-wide text-slate-400">
                    Deliver to
                  </span>
                  <span className="block truncate text-sm font-semibold text-slate-800">
                    {locationLoading
                      ? "Detecting location..."
                      : deliveryLocation}
                  </span>
                </span>
              </button>

              {/* Main Navigation (SM+ — All Tablets & Desktops) */}
              <nav
                className="hidden items-center gap-0.5 sm:flex lg:gap-1"
                aria-label="Main navigation"
              >
                {publicNavigation.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) =>
                      `relative rounded-xl px-2 py-1.5 text-xs font-semibold transition md:px-2.5 md:py-2 md:text-sm xl:px-3 xl:py-2.5 ${
                        isActive
                          ? "bg-orange-50 text-orange-600"
                          : "text-slate-600 hover:bg-white hover:text-slate-950"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            {/* RIGHT SIDE */}
            <div className="flex shrink-0 items-center gap-1 sm:gap-1.5 lg:gap-2">
              {/* XL Full Search (1280px+) */}
              <form
                onSubmit={handleSearchSubmit}
                className="hidden xl:block xl:w-[220px] 2xl:w-[260px]"
              >
                <div className="group flex h-10 w-full items-center rounded-2xl border border-slate-200 bg-white px-2.5 shadow-sm transition-all duration-300 hover:border-orange-200 hover:shadow-md focus-within:border-orange-300 focus-within:ring-4 focus-within:ring-orange-100">
                  <Search
                    className="h-4 w-4 shrink-0 text-orange-500"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search food or restaurant..."
                    aria-label="Search food or restaurant"
                    className="min-w-0 flex-1 bg-transparent px-2 text-sm text-slate-900 outline-none placeholder:text-slate-400"
                  />
                  <button
                    type="submit"
                    disabled={!searchQuery.trim()}
                    aria-label="Search"
                    className="ml-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-white transition hover:bg-orange-500 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Search className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>

              {/* Tablet Expandable Search (640px - 1279px) */}
              <div
                ref={tabletSearchRef}
                className="relative hidden h-9 w-9 sm:block md:h-10 md:w-10 xl:hidden"
              >
                <button
                  type="button"
                  onClick={() => setTabletSearchOpen(true)}
                  aria-label="Open search"
                  className={`absolute inset-0 inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-600 transition-all duration-200 hover:bg-orange-50 hover:text-orange-600 md:h-10 md:w-10 ${
                    tabletSearchOpen
                      ? "pointer-events-none scale-90 opacity-0"
                      : "scale-100 opacity-100"
                  }`}
                >
                  <Search className="h-4 w-4 md:h-5 md:w-5" />
                </button>

                <form
                  onSubmit={handleSearchSubmit}
                  className={`absolute right-0 top-0 z-50 flex h-9 items-center overflow-hidden rounded-2xl border border-orange-200 bg-white shadow-xl shadow-slate-900/10 transition-all duration-300 ease-out sm:w-[220px] md:h-10 md:w-[245px] lg:w-[270px] ${
                    tabletSearchOpen
                      ? "visible translate-x-0 scale-100 opacity-100"
                      : "invisible pointer-events-none translate-x-3 scale-95 opacity-0"
                  }`}
                >
                  <span className="flex h-full shrink-0 items-center pl-2.5">
                    <Search className="h-4 w-4 text-orange-500" />
                  </span>
                  <input
                    ref={tabletSearchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search food or restaurant..."
                    aria-label="Search food or restaurant"
                    className="min-w-0 flex-1 bg-transparent px-2 text-sm text-slate-900 outline-none placeholder:text-slate-400"
                  />
                  <button
                    type="submit"
                    disabled={!searchQuery.trim()}
                    aria-label="Search"
                    className="mr-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-rose-500 text-white shadow-sm transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Search className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setTabletSearchOpen(false)}
                    aria-label="Close search"
                    className="mr-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-800"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </form>
              </div>

              {/* Cart */}
              <button
                type="button"
                onClick={() => navigate("/cart")}
                aria-label={
                  cartCount > 0 ? `Cart with ${cartCount} items` : "Cart"
                }
                className="relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-600 transition hover:bg-orange-50 hover:text-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/30 md:h-10 md:w-10"
              >
                <ShoppingBag className="h-4 w-4 md:h-5 md:w-5" />
                {cartCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex min-h-4 min-w-4 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-rose-500 px-1 text-[10px] font-bold text-white ring-2 ring-[#fffaf5] md:min-h-5 md:min-w-5">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </button>

              {/* Auth (SM+ — All Tablets & Desktops) */}
              <div className="hidden sm:block">
                {isAuthenticated ? (
                  <Dropdown
                    width="lg"
                    trigger={
                      <button
                        type="button"
                        className="flex min-h-9 items-center gap-2 rounded-xl px-1.5 py-1 transition hover:bg-white hover:shadow-sm md:min-h-10"
                      >
                        <Avatar
                          src={user?.image || ""}
                          name={user?.name || ""}
                          size="sm"
                        />
                        <span className="hidden max-w-24 truncate text-sm font-semibold text-slate-800 2xl:block">
                          {user?.name}
                        </span>
                        <ChevronDown className="hidden h-4 w-4 text-slate-400 2xl:block" />
                      </button>
                    }
                    header={
                      <div>
                        <p className="truncate text-sm font-semibold text-slate-900">
                          {user?.name}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-slate-500">
                          {user?.email}
                        </p>
                      </div>
                    }
                    items={[
                      {
                        key: "profile",
                        label: "My Profile",
                        icon: User,
                        onClick: () => navigate("/profile"),
                      },
                      {
                        key: "addresses",
                        label: "Saved Addresses",
                        icon: MapPinned,
                        onClick: () => navigate("/addresses"),
                      },
                      {
                        key: "orders",
                        label: "My Orders",
                        icon: PackageOpen,
                        onClick: () => navigate("/orders"),
                      },
                      { type: "separator", key: "logout-divider" },
                      {
                        key: "logout",
                        label: "Logout",
                        icon: LogOut,
                        danger: true,
                        onClick: handleLogout,
                      },
                    ]}
                  />
                ) : (
                  <div className="flex items-center gap-1">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => navigate("/login")}
                    >
                      Login
                    </Button>
                    <Button size="sm" onClick={() => navigate("/register")}>
                      Sign Up
                    </Button>
                  </div>
                )}
              </div>

              {/* Mobile Hamburger Button (ONLY < 640px) */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-white shadow-sm transition hover:bg-orange-600 hover:shadow-md sm:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Mobile Search (Compact Width, Centered, ONLY < 640px) */}
          <form
            onSubmit={handleSearchSubmit}
            className="mx-auto max-w-xs pb-3 sm:hidden"
          >
            <div className="flex min-h-9 w-full items-center rounded-2xl border border-orange-100 bg-white px-2.5 shadow-sm transition focus-within:border-orange-300 focus-within:ring-4 focus-within:ring-orange-100">
              <Search className="h-4 w-4 shrink-0 text-orange-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search food or restaurant..."
                aria-label="Search food or restaurant"
                className="min-w-0 flex-1 bg-transparent px-2 text-sm text-slate-900 outline-none placeholder:text-slate-400"
              />
              <button
                type="submit"
                disabled={!searchQuery.trim()}
                aria-label="Search"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-rose-500 text-white shadow-sm transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Search className="h-3.5 w-3.5" />
              </button>
            </div>
          </form>
        </Container>
      </header>

      {/* =========================
          MOBILE DRAWER (< 640px)
      ========================== */}
      <Drawer
        open={mobileMenuOpen}
        onClose={closeMobileMenu}
        title={settings.siteName}
        size="md"
        footer={
          !isAuthenticated ? (
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                onClick={() => handleNavigate("/login")}
              >
                Login
              </Button>
              <Button onClick={() => handleNavigate("/register")}>
                Sign Up
              </Button>
            </div>
          ) : (
            <Button
              variant="danger"
              fullWidth
              leftIcon={LogOut}
              onClick={handleLogout}
            >
              Logout
            </Button>
          )
        }
      >
        <div className="p-4">
          {/* Location */}
          <button
            type="button"
            onClick={detectCurrentLocation}
            className="mb-5 flex w-full items-center gap-3 rounded-2xl bg-gradient-to-r from-orange-50 to-rose-50 p-3.5 text-left"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-orange-600 shadow-sm">
              <MapPin className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-medium text-slate-500">
                Deliver to
              </span>
              <span className="block truncate text-sm font-semibold text-slate-900">
                {locationLoading ? "Detecting location..." : deliveryLocation}
              </span>
            </span>
          </button>

          {/* User Info */}
          {isAuthenticated && (
            <div className="mb-5 flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3 shadow-sm">
              <Avatar
                src={user?.image || ""}
                name={user?.name || ""}
                size="md"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {user?.name}
                </p>
                <p className="truncate text-xs text-slate-500">
                  {user?.email}
                </p>
              </div>
            </div>
          )}

          {/* Navigation Links */}
          <nav className="space-y-1">
            {publicNavigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  `flex min-h-11 items-center rounded-xl px-3.5 text-sm font-semibold transition ${
                    isActive
                      ? "bg-orange-50 text-orange-600"
                      : "text-slate-700 hover:bg-slate-50"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            {/* Cart */}
            <button
              type="button"
              onClick={() => handleNavigate("/cart")}
              className="flex min-h-11 w-full items-center justify-between rounded-xl px-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <span className="flex items-center gap-3">
                <ShoppingBag className="h-4 w-4" />
                Cart
              </span>
              {cartCount > 0 && (
                <span className="rounded-full bg-orange-100 px-2 py-0.5 text-xs font-bold text-orange-700">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Authenticated Links */}
            {isAuthenticated && (
              <>
                <button
                  type="button"
                  onClick={() => handleNavigate("/profile")}
                  className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  <User className="h-4 w-4" />
                  My Profile
                </button>

                <button
                  type="button"
                  onClick={() => handleNavigate("/addresses")}
                  className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  <MapPinned className="h-4 w-4" />
                  Saved Addresses
                </button>
              </>
            )}
          </nav>
        </div>
      </Drawer>
    </>
  );
};

export default PublicNavbar;