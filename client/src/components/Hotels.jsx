import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import axios from "axios";
import { Link } from "react-router-dom";
import SkeletonCard from "./SkeletonCard";

const hotelsApiBase = (import.meta.env.VITE_BASE_URL || "https://my-dream-place.onrender.com").replace(/\/+$/, "");

const responsive = {
  desktop: { breakpoint: { max: 3000, min: 1024 }, items: 3 },
  tablet: { breakpoint: { max: 1024, min: 640 }, items: 2 },
  mobile: { breakpoint: { max: 640, min: 0 }, items: 1 },
};

const Hotels = () => {
  const [imageIndexes, setImageIndexes] = useState({});
  const featuredQuery = useQuery({
    queryKey: ["featured-hotels"],
    queryFn: async () => {
      const { data } = await axios.get(`${hotelsApiBase}/api/hotels`, {
        params: { page: 1, limit: 12, sort: "rating_desc" },
      });
      return Array.isArray(data?.posts) ? data.posts : [];
    },
  });
  const posts = useMemo(
    () => (Array.isArray(featuredQuery.data) ? featuredQuery.data.filter(Boolean) : []),
    [featuredQuery.data]
  );

  useEffect(() => {
    if (featuredQuery.isError) toast.error("Could not load featured stays.");
  }, [featuredQuery.isError]);

  useEffect(() => {
    if (posts.length < 1) return undefined;
    const interval = setInterval(() => {
      setImageIndexes((previous) => {
        const next = { ...previous };
        posts.forEach((post) => {
          const imageCount = post.images?.length || 0;
          if (imageCount > 1) next[post._id] = ((previous[post._id] || 0) + 1) % imageCount;
        });
        return next;
      });
    }, 4500);
    return () => clearInterval(interval);
  }, [posts]);

  return (
    <section className="mx-auto mt-14 max-w-7xl px-5 py-8 sm:px-6 lg:px-8">
      <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.17em] text-teal-700">Top rated</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Popular stays</h2>
          <p className="mt-2 text-slate-600">Highest-rated properties currently available to book.</p>
        </div>
        <Link to="/search" className="font-semibold text-teal-800 transition hover:text-teal-950">
          See all stays <span aria-hidden="true">→</span>
        </Link>
      </div>
      {featuredQuery.isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <SkeletonCard count={3} />
        </div>
      ) : posts.length ? (
        <Carousel
          responsive={responsive}
          removeArrowOnDeviceType={["mobile"]}
          itemClass="px-2 pb-2"
          containerClass="-mx-2"
          dotListClass="!static mt-4"
          showDots={posts.length > 3}
        >
          {posts.map((hotel) => {
            const images = hotel.images || [];
            const image = images[imageIndexes[hotel._id] || 0];
            const rating = Number(hotel.rating);
            const price = Number(hotel.price);

            return (
              <Link
                key={hotel._id}
                to={`/product/${hotel.slug}`}
                className="group mx-auto block h-full max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
              >
                <div className="relative h-64 overflow-hidden bg-slate-100">
                  {image ? (
                    <img
                      src={image}
                      alt={hotel.title || "Property photo"}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-slate-400">
                      Photo unavailable
                    </div>
                  )}
                  {Number.isFinite(rating) && rating > 0 && (
                    <span className="absolute right-3.5 top-3.5 rounded-full bg-slate-900/80 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
                      ★ {rating.toFixed(1)}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="truncate text-lg font-bold text-slate-900">{hotel.title}</h3>
                  <p className="mt-1 truncate text-sm text-slate-500">
                    {hotel.hotelLocation || "Explore this destination"}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm">
                    <span className="font-bold text-slate-900">
                      {Number.isFinite(price) && price > 0
                        ? `₹${price.toLocaleString("en-IN")} / night`
                        : "View rates"}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-teal-800">
                      Details <span className="transition group-hover:translate-x-1" aria-hidden="true">→</span>
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </Carousel>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600">
          No stays returned right now.{" "}
          <Link to="/search" className="font-semibold text-teal-800 hover:underline">
            Open stay search
          </Link>
        </div>
      )}
    </section>
  );
};

export default Hotels;
