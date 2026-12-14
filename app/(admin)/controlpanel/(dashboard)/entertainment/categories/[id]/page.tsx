"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Pencil } from "lucide-react";
import Image from "next/image";

interface Category {
  id: number;
  category_name: string;
  menu_name: string | null;
  slug: string;
  image: string;
  description: string;
  long_description: string | null;
  has_details: boolean;
  status: "ACTIVE" | "INACTIVE";

  created_by: string | null;
  created_at: string;

  updated_by: string | null;
  updated_at: string | null;
}

const Page = () => {
  const { id } = useParams();

  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategory();
  }, []);

  const fetchCategory = async () => {
    try {
      const response = await fetch(`/api/categories/${id}`);
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }
      console.log(result.category, "category");

      setCategory(result.category);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="rounded-xl border border-gray-700 bg-[#181616] p-8 text-center text-white">
        Loading...
      </div>
    );
  }

  if (!category) {
    return (
      <div className="rounded-xl border border-gray-700 bg-[#181616] p-8 text-center text-red-400">
        Category not found.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Back */}
      <Link
        href="/controlpanel/entertainment/categories"
        className="inline-flex items-center gap-2 rounded-lg border border-gray-700 bg-[#181616] px-4 py-2 text-sm font-medium 
          text-white transition hover:border-[#C9AC8C] hover:text-[#C9AC8C]"
      >
        <ArrowLeft size={18} />
        Back
      </Link>

      {/* Header */}
      <div className="flex items-center justify-between rounded-xl border border-gray-700 bg-[#181616] p-6">
        <div>
          <h1 className="text-3xl font-bold text-white">View Category</h1>
          <p className="mt-2 text-gray-400">
            View entertainment category details.
          </p>
        </div>

        <Link
          href={`/controlpanel/entertainment/categories/${category.id}/edit`}
          className="inline-flex items-center gap-2 rounded-lg bg-[#C9AC8C] px-5 py-3 font-medium text-black transition 
            hover:opacity-90"
        >
          <Pencil size={18} />
          Edit
        </Link>
      </div>

      {/* Details */}
      <div className="rounded-xl border border-gray-700 bg-[#181616] p-6">
        <div className="grid gap-6 md:grid-cols-2">
          {/* Category Name */}
          <div className="group rounded-xl border border-[#C9AC8C]/15 bg-[#C9AC8C]/3 p-4 transition-all duration-300 hover:border-[#C9AC8C]/40">
            <p className="mb-2 text-sm text-gray-400">Category Name</p>
            <p className="font-medium text-white">{category.category_name}</p>
          </div>

          {/* Menu Name */}
          {category.has_details && (
            <div className="group rounded-xl border border-[#C9AC8C]/15 bg-[#C9AC8C]/3 p-4 transition-all duration-300 hover:border-[#C9AC8C]/40">
              <p className="mb-2 text-sm text-gray-400">Menu Name</p>
              <p className="font-medium text-white">{category.menu_name}</p>
            </div>
          )}

          {/* Slug */}
          <div className="rounded-xl border border-[#C9AC8C]/15 bg-[#C9AC8C]/3 p-4 transition-all duration-300 hover:border-[#C9AC8C]/40">
            <p className="mb-2 text-sm text-gray-400">Slug</p>
            <p className="break-all font-mono text-[#C9AC8C]">
              {category.slug}
            </p>
          </div>

          {/* Status */}
          <div className="rounded-xl border border-[#C9AC8C]/15 bg-[#C9AC8C]/3 p-4 transition-all duration-300 hover:border-[#C9AC8C]/40">
            <p className="mb-2 text-sm text-gray-400">Status</p>

            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${
                category.status === "ACTIVE"
                  ? "border-green-700/50 bg-green-500/10 text-green-400"
                  : "border-red-700/50 bg-red-500/10 text-red-400"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  category.status === "ACTIVE" ? "bg-green-400" : "bg-red-400"
                }`}
              />

              {category.status}
            </span>
          </div>

          {/* Has Details Page */}
          <div className="rounded-xl border border-[#C9AC8C]/15 bg-[#C9AC8C]/3 p-4 transition-all duration-300 hover:border-[#C9AC8C]/40">
            <p className="mb-2 text-sm text-gray-400">Has Details Page</p>

            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${
                category.has_details
                  ? "border-green-700/50 bg-green-500/10 text-green-400"
                  : "border-red-700/50 bg-red-500/10 text-red-400"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  category.has_details ? "bg-green-400" : "bg-red-400"
                }`}
              />

              {category.has_details ? "Yes" : "No"}
            </span>
          </div>

          {/* Category Image */}
          <div className="rounded-xl border border-[#C9AC8C]/15 bg-[#C9AC8C]/3 p-4 md:col-span-2">
            <p className="mb-2 text-sm text-gray-400">Image</p>

            <div className="mb-4 h-px w-12 bg-[#C9AC8C]/50" />

            {category.image ? (
              <div
                className="
          group relative h-64 w-full max-w-md
          overflow-hidden rounded-lg
          ring-1 ring-[#C9AC8C]/30
          transition-all duration-500
          hover:ring-[#C9AC8C]/70
          hover:shadow-[0_8px_25px_rgba(201,172,140,0.12)]
        "
              >
                {/* Animated Top Accent */}
                <div
                  aria-hidden="true"
                  className="
            absolute inset-x-0 top-0 z-10
            h-[2px] origin-left scale-x-0
            bg-[#C9AC8C]
            transition-transform duration-500
            group-hover:scale-x-100
          "
                />

                <Image
                  src={
                    category.image?.startsWith("http")
                      ? category.image
                      : `/api/uploads/${category.image}`
                  }
                  alt={category.category_name}
                  fill
                  className="
            rounded-lg object-cover
            transition-transform duration-700 ease-out
            group-hover:scale-105
            motion-reduce:transform-none
          "
                />
              </div>
            ) : (
              <div
                className="
          flex h-64 w-full max-w-md
          items-center justify-center
          rounded-lg border border-dashed
          border-[#C9AC8C]/25
          bg-[#C9AC8C]/3 text-gray-500
        "
              >
                No Image Available
              </div>
            )}
          </div>

          {/* Description */}
          <div
            className="
      rounded-xl border border-[#C9AC8C]/15
      bg-[#C9AC8C]/3 p-4
      transition-all duration-300
      hover:border-[#C9AC8C]/40
      md:col-span-2
    "
          >
            <p className="mb-2 text-sm text-gray-400">Description</p>

            <div className="mb-4 h-px w-12 bg-[#C9AC8C]/50" />

            <p className="leading-relaxed text-[#E5DED6]">
              {category.description}
            </p>
          </div>

          {/* Long Description */}
          {category.has_details && (
            <div
              className="
        rounded-xl border border-[#C9AC8C]/15
        bg-[#C9AC8C]/3 p-4
        transition-all duration-300
        hover:border-[#C9AC8C]/40
        md:col-span-2
      "
            >
              <p className="mb-2 text-sm text-gray-400">Long Description</p>

              <div className="mb-4 h-px w-12 bg-[#C9AC8C]/50" />

              <p className="whitespace-pre-line leading-relaxed text-[#E5DED6]">
                {category.long_description}
              </p>
            </div>
          )}

          {/* Created By */}
          <div className="rounded-xl border border-[#C9AC8C]/15 bg-[#C9AC8C]/3 p-4 transition-all duration-300 hover:border-[#C9AC8C]/40">
            <p className="mb-2 text-sm text-gray-400">Created By</p>
            <p className="text-white">{category.created_by ?? "-"}</p>
          </div>

          {/* Created At */}
          <div className="rounded-xl border border-[#C9AC8C]/15 bg-[#C9AC8C]/3 p-4 transition-all duration-300 hover:border-[#C9AC8C]/40">
            <p className="mb-2 text-sm text-gray-400">Created At</p>
            <p className="text-white">
              {new Date(category.created_at).toLocaleString()}
            </p>
          </div>

          {/* Updated By */}
          <div className="rounded-xl border border-[#C9AC8C]/15 bg-[#C9AC8C]/3 p-4 transition-all duration-300 hover:border-[#C9AC8C]/40">
            <p className="mb-2 text-sm text-gray-400">Updated By</p>
            <p className="text-white">{category.updated_by ?? "-"}</p>
          </div>

          {/* Updated At */}
          <div className="rounded-xl border border-[#C9AC8C]/15 bg-[#C9AC8C]/3 p-4 transition-all duration-300 hover:border-[#C9AC8C]/40">
            <p className="mb-2 text-sm text-gray-400">Updated At</p>
            <p className="text-white">
              {category.updated_at
                ? new Date(category.updated_at).toLocaleString()
                : "-"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
