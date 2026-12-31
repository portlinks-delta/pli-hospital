"use client";

import { MapPin, Phone, Pill } from "lucide-react";
import { useCustomer } from "@/components/customer-provider";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { Photo } from "@/components/photo";
import { TimingsList } from "@/components/timings-list";
import { formatPrice, getTodayStatus } from "@/lib/helpers";

export default function CustomerHospitalPage() {
  const { hospital, doctors, services } = useCustomer();

  return (
    <>
      <PageHeader
        title={hospital.name}
        description={getTodayStatus(hospital.timings)}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border p-5 shadow-sm">
          <h2 className="mb-2 font-heading text-lg font-semibold">
            Hospital timings
          </h2>
          <TimingsList timings={hospital.timings} />
        </section>

        <section className="space-y-3 rounded-2xl border p-5 text-sm shadow-sm">
          <h2 className="font-heading text-lg font-semibold">Contact</h2>
          {hospital.photo && (
            <img
              src={hospital.photo}
              alt={hospital.name}
              className="max-h-52 w-full rounded-xl object-cover"
            />
          )}
          <p className="flex items-center gap-2">
            <Phone className="size-4 text-primary" /> {hospital.phone}
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="size-4 text-primary" />
            {[hospital.address, hospital.city].filter(Boolean).join(", ")}
          </p>
          {hospital.hasPharmacy && (
            <p className="flex items-center gap-2">
              <Pill className="size-4 text-primary" />
              {[hospital.pharmacy.name, hospital.pharmacy.phone]
                .filter(Boolean)
                .join(", ")}
            </p>
          )}
        </section>
      </div>

      <section className="space-y-3">
        <h2 className="font-heading text-lg font-semibold">Doctors</h2>
        {doctors.length === 0 && <EmptyState title="No doctors yet" />}
        <div className="grid gap-6 lg:grid-cols-2">
          {doctors.map((doctor) => (
            <article
              key={doctor.id}
              className="rounded-2xl border p-5 shadow-sm"
            >
              <div className="mb-2 flex items-center gap-3">
                <Photo
                  src={doctor.photo}
                  name={doctor.name}
                  className="size-12"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="font-heading font-semibold">{doctor.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {doctor.specialization}
                  </p>
                </div>
                <span className="text-sm font-medium">
                  {formatPrice(doctor.fee)}
                </span>
              </div>
              <TimingsList timings={doctor.timings} />
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-lg font-semibold">Services</h2>
        {services.length === 0 ? (
          <EmptyState title="No services yet" />
        ) : (
          <ul className="divide-y rounded-2xl border text-sm shadow-sm">
            {services.map((service) => (
              <li key={service.id} className="flex justify-between gap-4 p-4">
                <span>
                  {service.name}{" "}
                  <span className="text-muted-foreground">
                    ({service.category})
                  </span>
                </span>
                <span className="font-medium">{formatPrice(service.price)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
