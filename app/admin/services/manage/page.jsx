"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Wrench,
  Star,
  Eye,
  Trash2,
} from "lucide-react";

export default function ManageServicesPage() {
const router = useRouter();
const [actionModal,
  setActionModal] =
  useState(null);
  const [services, setServices] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [filter, setFilter] =
    useState("all");

  const [selectedService,
    setSelectedService] =
    useState(null);

  useEffect(() => {
    fetchServices();
  }, []);

  useEffect(() => {
  if (selectedService) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "auto";
  }

  return () => {
    document.body.style.overflow = "auto";
  };
}, [selectedService]);

  const fetchServices =
    async () => {
      try {

        const res =
          await fetch(
            "/api/services"
          );

        const data =
          await res.json();

        setServices(data);

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }
    };

  const filteredServices =
    services.filter(
      (service) => {

        const matchesSearch =
          service.title
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            );

        const matchesFilter =
          filter === "all"
            ? true
            : filter ===
              "featured"
            ? service.featured
            : service.status ===
              filter;

        return (
          matchesSearch &&
          matchesFilter
        );
      }
    );

  const deleteService =
    async (id) => {

     

      try {

        await fetch(
          `/api/services/${id}`,
          {
            method: "DELETE",
          }
        );

        setServices(
          (prev) =>
            prev.filter(
              (service) =>
                service._id !== id
            )
        );

      } catch (error) {

        console.log(error);

        alert(
          "Delete failed"
        );

      }
    };

  const toggleFeatured =
    async (service) => {

      try {

        const res =
          await fetch(
            `/api/services/${service._id}`,
            {
              method: "PATCH",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body:
                JSON.stringify({
                  featured:
                    !service.featured,
                }),
            }
          );

        const data =
          await res.json();

        setServices(
          (prev) =>
            prev.map((item) =>
              item._id ===
              service._id
                ? data.service
                : item
            )
        );

      } catch (error) {

        console.log(error);

      }
    };

  const toggleStatus =
    async (service) => {

      try {

        const res =
          await fetch(
            `/api/services/${service._id}`,
            {
              method: "PATCH",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body:
                JSON.stringify({
                  status:
                    service.status ===
                    "active"
                      ? "inactive"
                      : "active",
                }),
            }
          );

        const data =
          await res.json();

        setServices(
          (prev) =>
            prev.map((item) =>
              item._id ===
              service._id
                ? data.service
                : item
            )
        );

      } catch (error) {

        console.log(error);

      }
    };

  if (loading) {
    return (
      <div className="space-y-8">

        <h1
          className="
            text-4xl
            font-bold
            text-white
          "
        >
          Manage Services
        </h1>

      </div>
    );
  }

  return (
    <>
    <div className="space-y-8">

      {/* Header */}

      <div>

        <h1
          className="
            text-4xl
            font-bold
            text-white
          "
        >
          Manage Services
        </h1>

        <p
          className="
            mt-2
            text-zinc-400
          "
        >
          Manage, edit,
          feature and control
          all mechanic services.
        </p>

      </div>      {/* Stats */}

      <div
        className="
          grid
          gap-6
          md:grid-cols-2
          xl:grid-cols-4
        "
      >

        <div
          className="
            rounded-3xl
            border
            border-white/10
            bg-[#0b0b0b]
            p-6
          "
        >
          <Wrench
            size={28}
            className="text-blue-400"
          />

          <p
            className="
              mt-4
              text-zinc-400
            "
          >
            Total Services
          </p>

          <h2
            className="
              mt-2
              text-4xl
              font-bold
              text-white
            "
          >
            {services.length}
          </h2>

        </div>

        <div
          className="
            rounded-3xl
            border
            border-green-500/20
            bg-[#0b0b0b]
            p-6
          "
        >
          <Eye
            size={28}
            className="text-green-400"
          />

          <p
            className="
              mt-4
              text-zinc-400
            "
          >
            Active Services
          </p>

          <h2
            className="
              mt-2
              text-4xl
              font-bold
              text-white
            "
          >
            {
              services.filter(
                (s) =>
                  s.status ===
                  "active"
              ).length
            }
          </h2>

        </div>

        <div
          className="
            rounded-3xl
            border
            border-yellow-500/20
            bg-[#0b0b0b]
            p-6
          "
        >
          <Star
            size={28}
            className="text-yellow-400"
          />

          <p
            className="
              mt-4
              text-zinc-400
            "
          >
            Featured Services
          </p>

          <h2
            className="
              mt-2
              text-4xl
              font-bold
              text-white
            "
          >
            {
              services.filter(
                (s) =>
                  s.featured
              ).length
            }
          </h2>

        </div>

        <div
          className="
            rounded-3xl
            border
            border-red-500/20
            bg-[#0b0b0b]
            p-6
          "
        >
          <Trash2
            size={28}
            className="text-red-400"
          />

          <p
            className="
              mt-4
              text-zinc-400
            "
          >
            Inactive Services
          </p>

          <h2
            className="
              mt-2
              text-4xl
              font-bold
              text-white
            "
          >
            {
              services.filter(
                (s) =>
                  s.status ===
                  "inactive"
              ).length
            }
          </h2>

        </div>

      </div>

      {/* Search & Filter */}

      <div
        className="
          rounded-3xl
          border
          border-white/10
          bg-[#0b0b0b]
          p-6
        "
      >

        <div
          className="
            flex
            flex-col
            gap-4
            lg:flex-row
          "
        >

          <div
            className="
              relative
              flex-1
            "
          >

            <Search
              size={18}
              className="
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                text-zinc-500
              "
            />

            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              placeholder="Search Service..."
              className="
                w-full
                rounded-2xl
                border
                border-white/10
                bg-white/5
                py-3
                pl-12
                pr-4
                text-white
                outline-none
              "
            />

          </div>

          <select
            value={filter}
            onChange={(e) =>
              setFilter(
                e.target.value
              )
            }
            className="
              rounded-2xl
              border
              border-white/10
              bg-white/5
              px-5
              text-white
            "
          >

            <option value="all">
              All Services
            </option>

            <option value="active">
              Active
            </option>

            <option value="inactive">
              Inactive
            </option>

            <option value="featured">
              Featured
            </option>

          </select>

        </div>

      </div>      {/* Services Grid */}

      <div
        className="
          grid
          gap-6
          md:grid-cols-2
          xl:grid-cols-3
        "
      >

        {filteredServices.map(
          (service) => (

            <div
              key={service._id}
              className="
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-[#0b0b0b]
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-blue-500/30
              "
            >

              {/* Image */}

              <div className="relative">

                <img
                  src={
                    service.featuredImage
                  }
                  alt={
                    service.title
                  }
                  className="
                    h-60
                    w-full
                    object-cover
                  "
                />

              <div
  className="
    absolute
    top-4
    left-4
    right-4
    flex
    justify-between
    items-center
  "
>

  {service.featured && (
    <span
      className="
        rounded-full
        bg-yellow-500/20
        px-3
        py-1
        text-xs
        text-yellow-300
      "
    >
      Featured
    </span>
  )}

  <span
    className={`
      rounded-full
      px-3
      py-1
      text-xs

      ${
        service.status === "active"
          ? "bg-green-500/20 text-green-300"
          : "bg-red-500/20 text-red-300"
      }
    `}
  >
    {service.status}
  </span>

</div></div>

              {/* Content */}

              <div className="p-6">

                <h2
                  className="
                    text-xl
                    font-bold
                    text-white
                  "
                >
                  {service.title}
                </h2>

                <p
                  className="
                    mt-3
                    line-clamp-2
                    text-sm
                    text-zinc-400
                  "
                >
                  {
                    service.shortDescription
                  }
                </p>

                <div
                  className="
                    mt-5
                    flex
                    items-center
                    justify-between
                  "
                >

                  <div>

                    <p
                      className="
                        text-xs
                        text-zinc-500
                      "
                    >
                      Starting From
                    </p>

                    <h3
                      className="
                        text-2xl
                        font-bold
                        text-white
                      "
                    >
                      $
                      {
                        service.startingPrice
                      }
                    </h3>

                  </div>

                  <div
                    className="
                      text-right
                    "
                  >

                    <p
                      className="
                        text-xs
                        text-zinc-500
                      "
                    >
                      Estimated Time
                    </p>

                    <p
                      className="
                        font-medium
                        text-white
                      "
                    >
                      {
                        service.estimatedTime
                      }
                    </p>

                  </div>

                </div>

                <div
                  className="
                    mt-6
                    grid
                    gap-2
                  "
                >

                  <button
                    onClick={() =>
                      setSelectedService(
                        service
                      )
                    }
                    className="
                      rounded-2xl
                      border
                      border-white/10
                      bg-white/5
                      py-3
                      text-white
                      transition-all
                      hover:bg-white/10
                    "
                  >
                    View Details
                  </button>

                  <button
  onClick={() =>
    router.push(
      `/admin/services/edit/${service._id}`
    )
  }
  className="
    rounded-2xl
    bg-blue-600
    py-3
    text-white
    font-medium
    transition-all
    hover:bg-blue-700
  "
>
  Edit Service
</button>

                  <div
                    className="
                      flex
                      gap-2
                    "
                  >

                    <button
                   onClick={() =>
  setActionModal({
    type: "featured",
    service,
    title:
      service.featured
        ? "Remove Featured Service?"
        : "Make Featured Service?",
    description:
      service.featured
        ? "This service will be removed from featured listings."
        : "This service will appear in featured service sections.",
  })
}
                      className={`
                        flex-1
                        rounded-2xl
                        py-3
                        text-white

                        ${
                          service.featured
                            ? "bg-yellow-600"
                            : "bg-zinc-700"
                        }
                      `}
                    >
                      {
                        service.featured
                          ? "Featured"
                          : "Make Featured"
                      }
                    </button>

                    <button
                     onClick={() =>
  setActionModal({
    type: "status",
    service,
    title:
      service.status ===
      "active"
        ? "Deactivate Service?"
        : "Activate Service?",
    description:
      service.status ===
      "active"
        ? "Customers will no longer see this service."
        : "Customers will be able to book this service again.",
  })
}
                      className={`
                        flex-1
                        rounded-2xl
                        py-3
                        text-white

                        ${
                          service.status ===
                          "active"
                            ? "bg-green-600"
                            : "bg-red-600"
                        }
                      `}
                    >
                      {
                        service.status ===
                        "active"
                          ? "Active"
                          : "Inactive"
                      }
                    </button>

                  </div>

                  <button
               onClick={() =>
  setActionModal({
    type: "delete",
    service,
    title:
      "Delete Service?",
    description:
      "This action cannot be undone and will permanently remove the service.",
  })
}
                    className="
                      rounded-2xl
                      bg-red-600
                      py-3
                      text-white
                      transition-all
                      hover:bg-red-700
                    "
                  >
                    Delete Service
                  </button>

                </div>

              </div>

            </div>
          )
        )}

      </div> 
           {/* Service View Modal */}

    {selectedService && (
  <div
    style={{
      position: "fixed",
      inset: 0,
      zIndex: 99999,
      background: "rgba(0,0,0,.95)",
      overflowY: "auto",
    }}
  >
    <div
      className="
        mx-auto
        w-full
        max-w-5xl
        p-4
        md:p-6
      "
    >

      {/* Hero Section */}

      <div
        className="
          overflow-hidden
          rounded-3xl
          border
          border-white/10
          bg-[#0b0b0b]
        "
      >

        <div className="relative p-4">

          <img
            src={selectedService.featuredImage}
            alt={selectedService.title}
           className="
  h-[220px]
  w-full
  object-cover
  sm:h-[280px]
  md:h-[350px]
  lg:h-[420px]
"
          />

          {/* Overlay */}

          <div
            className="
              absolute
              inset-0
              bg-gradient-to-t
              from-black
              via-black/60
              to-transparent
            "
          />

          {/* Close Button */}

          <button
            onClick={() =>
              setSelectedService(null)
            }
           className="
  absolute
  left-4
  top-4
  z-50
  flex
  h-11
  w-11
  items-center
  justify-center
  rounded-full
  bg-red-500
  text-lg
  font-bold
  text-white
  shadow-lg
"
          >
            ✕
          </button>

          {/* Badges */}

<div
  className="
    absolute
    left-20
    top-5
    p-4
    z-40
    flex
    flex-wrap
    gap-2
  "
>

            {selectedService.featured && (
              <span
                className="
                  rounded-full
                  border
                  border-yellow-500/20
                  bg-yellow-500/10
                  px-3
                  py-1
                  text-xs
                  font-medium
                  text-yellow-300
                "
              >
                Featured
              </span>
            )}

            <span
              className={`
                rounded-full
                px-3
                py-1
                text-xs
                font-medium

                ${
                  selectedService.status ===
                  "active"
                    ? `
                      border
                      border-green-500/20
                      bg-green-500/10
                      text-green-300
                    `
                    : `
                      border
                      border-red-500/20
                      bg-red-500/10
                      text-red-300
                    `
                }
              `}
            >
              {selectedService.status}
            </span>

          </div>

          {/* Hero Content */}

          <div
            className="
              absolute
              bottom-0
              left-0
              w-full
              p-5
              md:p-8
            "
          >

            <h2
              className="
                text-3xl
                font-bold
                text-white
                md:text-5xl
              "
            >
              {selectedService.title}
            </h2>

            <p
              className="
                mt-3
                max-w-3xl
                text-sm
                text-zinc-300
                md:text-base
              "
            >
              {
                selectedService.shortDescription
              }
            </p>

          </div>

        </div>

      </div>      {/* Quick Info Cards */}

      <div
        className="
          mt-6
          grid
          gap-4
          md:grid-cols-3
        "
      >

        <div
          className="
            rounded-3xl
            border
            border-green-500/20
            bg-[#0b0b0b]
            p-6
          "
        >
          <p
            className="
              text-sm
              text-zinc-500
            "
          >
            Starting Price
          </p>

          <h3
            className="
              mt-2
              text-3xl
              font-bold
              text-white
            "
          >
            $
            {
              selectedService.startingPrice
            }
          </h3>
        </div>

        <div
          className="
            rounded-3xl
            border
            border-blue-500/20
            bg-[#0b0b0b]
            p-6
          "
        >
          <p
            className="
              text-sm
              text-zinc-500
            "
          >
            Estimated Time
          </p>

          <h3
            className="
              mt-2
              text-xl
              font-bold
              text-white
            "
          >
            {
              selectedService.estimatedTime
            }
          </h3>
        </div>

        <div
          className="
            rounded-3xl
            border
            border-purple-500/20
            bg-[#0b0b0b]
            p-6
          "
        >
          <p
            className="
              text-sm
              text-zinc-500
            "
          >
            Display Order
          </p>

          <h3
            className="
              mt-2
              text-3xl
              font-bold
              text-white
            "
          >
            {
              selectedService.displayOrder
            }
          </h3>
        </div>

      </div>

      {/* Description */}

      <div
        className="
          mt-6
          rounded-3xl
          border
          border-white/10
          bg-[#0b0b0b]
          p-6
          md:p-8
        "
      >

        <h3
          className="
            text-2xl
            font-bold
            text-white
          "
        >
          Full Description
        </h3>

       
        <div
  className="
    mt-5
    overflow-hidden
    break-words

    [&_*]:max-w-full
    [&_*]:break-words

    [&_img]:max-w-full
    [&_img]:h-auto
    [&_img]:rounded-2xl

    [&_h1]:text-3xl
    md:[&_h1]:text-4xl
    [&_h1]:font-bold
    [&_h1]:leading-tight
    [&_h1]:mb-6
    [&_h1]:text-white

    [&_h2]:mt-8
    [&_h2]:mb-4
    [&_h2]:text-2xl
    [&_h2]:font-bold
    [&_h2]:text-white

    [&_h3]:mt-6
    [&_h3]:mb-3
    [&_h3]:text-xl
    [&_h3]:font-semibold
    [&_h3]:text-white

    [&_p]:mb-5
    [&_p]:leading-8
    [&_p]:text-zinc-300

    [&_ul]:list-disc
    [&_ul]:pl-6
    [&_ul]:my-4

    [&_ol]:list-decimal
    [&_ol]:pl-6
    [&_ol]:my-4

    [&_li]:mb-2
    [&_strong]:text-white
    [&_a]:text-blue-400
  "
  dangerouslySetInnerHTML={{
    __html: (selectedService.description || "").replace(/&nbsp;/g, " "),
  }}
/>

      </div>      {/* Included Services */}

      <div
        className="
          mt-6
          rounded-3xl
          border
          border-white/10
          bg-[#0b0b0b]
          p-6
          md:p-8
        "
      >

        <h3
          className="
            text-2xl
            font-bold
            text-white
          "
        >
          Included Services
        </h3>

        <p
          className="
            mt-2
            text-zinc-400
          "
        >
          Everything included in this service package.
        </p>

 <div
  className="
    mt-6
    rounded-3xl
    border
    border-white/10
    bg-[#0b0b0b]
    p-6
    space-y-4
    md:p-8
    overflow-hidden
  "
>

          {selectedService.serviceDetails?.map(
            (
              item,
              index
            ) => (
           <div
  key={index}
  className="
    max-w-full
    break-words
    rounded-2xl
    border
    border-blue-500/20
    bg-blue-500/10
    px-4
    py-3
    text-sm
    font-medium
    text-blue-300
  "
>
                ✓ {item}
              </div>
            )
          )}

        </div>

      </div>

      {/* Gallery */}

      {selectedService.gallery?.length >
        0 && (

        <div
          className="
            mt-6
            rounded-3xl
            border
            border-white/10
            bg-[#0b0b0b]
            p-6
            md:p-8
          "
        >

          <h3
            className="
              text-2xl
              font-bold
              text-white
            "
          >
            Service Gallery
          </h3>

          <p
            className="
              mt-2
              text-zinc-400
            "
          >
            Additional service images.
          </p>

          <div
            className="
              mt-6
              grid
              grid-cols-1
              gap-4
              sm:grid-cols-2
              lg:grid-cols-3
            "
          >

            {selectedService.gallery.map(
              (
                image,
                index
              ) => (
                <div
                  key={index}
                  className="
                    overflow-hidden
                    rounded-3xl
                    border
                    border-white/10
                  "
                >

                  <img
                    src={image}
                    alt=""
                    className="
                      h-56
                      w-full
                      object-cover
                      transition-all
                      duration-300
                      hover:scale-105
                    "
                  />

                </div>
              )
            )}

          </div>

        </div>
      )}      {/* Service Information */}

      <div
        className="
          mt-6
          rounded-3xl
          border
          border-white/10
          bg-[#0b0b0b]
          p-6
          md:p-8
        "
      >

        <h3
          className="
            text-2xl
            font-bold
            text-white
          "
        >
          Service Information
        </h3>

        <div
          className="
            mt-6
            grid
            gap-4
            md:grid-cols-2
          "
        >

          <div
            className="
              rounded-2xl
              border
              border-white/10
              bg-white/5
              p-4
            "
          >
            <p className="text-zinc-500">
              Status
            </p>

            <p
              className="
                mt-2
                font-semibold
                text-white
              "
            >
              {selectedService.status}
            </p>
          </div>

          <div
            className="
              rounded-2xl
              border
              border-white/10
              bg-white/5
              p-4
            "
          >
            <p className="text-zinc-500">
              Featured
            </p>

            <p
              className="
                mt-2
                font-semibold
                text-white
              "
            >
              {selectedService.featured
                ? "Yes"
                : "No"}
            </p>
          </div>

          <div
            className="
              rounded-2xl
              border
              border-white/10
              bg-white/5
              p-4
            "
          >
            <p className="text-zinc-500">
              Slug
            </p>

            <p
              className="
                mt-2
                break-all
                text-white
              "
            >
              {selectedService.slug}
            </p>
          </div>

          <div
            className="
              rounded-2xl
              border
              border-white/10
              bg-white/5
              p-4
            "
          >
            <p className="text-zinc-500">
              Service ID
            </p>

            <p
              className="
                mt-2
                break-all
                text-white
              "
            >
              {selectedService._id}
            </p>
          </div>

        </div>

      </div>

      {/* Close Button */}

      <div className="mt-6">

        <button
          onClick={() =>
            setSelectedService(
              null
            )
          }
          className="
            w-full
            rounded-3xl
            bg-red-600
            py-4
            text-lg
            font-semibold
            text-white
            transition-all
            hover:bg-red-700
          "
        >
          Close Service Details
        </button>

      </div>

    </div>

  </div>
)}

    </div>
    {actionModal && (
  <div
    className="
      fixed
      inset-0
      z-[999999]
      flex
      items-center
      justify-center
      bg-black/80
      backdrop-blur-sm
      p-4
    "
    onClick={() =>
      setActionModal(null)
    }
  >
    <div
      onClick={(e) =>
        e.stopPropagation()
      }
      className="
        w-full
        max-w-md
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-[#0b0b0b]
        p-8
      "
    >
      <div
        className="
          absolute
          right-0
          top-0
          h-40
          w-40
          rounded-full
          bg-blue-600/10
          blur-[90px]
        "
      />

      <h3
        className="
          text-2xl
          font-bold
          text-white
        "
      >
        {actionModal.title}
      </h3>

      <p
        className="
          mt-4
          text-zinc-400
          leading-7
        "
      >
        {actionModal.description}
      </p>

      <div
        className="
          mt-8
          flex
          gap-4
        "
      >
        <button
          onClick={() =>
            setActionModal(null)
          }
          className="
            flex-1
            rounded-2xl
            border
            border-white/10
            py-3
            text-white
          "
        >
          Cancel
        </button>

        <button
          onClick={async () => {

            if (
              actionModal.type ===
              "delete"
            ) {

              await deleteService(
                actionModal.service._id
              );

            }

            if (
              actionModal.type ===
              "featured"
            ) {

              await toggleFeatured(
                actionModal.service
              );

            }

            if (
              actionModal.type ===
              "status"
            ) {

              await toggleStatus(
                actionModal.service
              );

            }

            setActionModal(null);

          }}
          className={`
            flex-1
            rounded-2xl
            py-3
            font-semibold
            text-white

            ${
              actionModal.type ===
              "delete"
                ? "bg-red-600 hover:bg-red-700"
                : "bg-blue-600 hover:bg-blue-700"
            }
          `}
        >
          Confirm
        </button>
      </div>
    </div>
  </div>
)}
    </>
  );
}