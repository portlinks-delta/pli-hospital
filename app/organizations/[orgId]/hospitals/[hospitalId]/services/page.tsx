"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { useData } from "@/components/data-provider";
import { DeleteDialog } from "@/components/delete-dialog";
import { EditButton } from "@/components/edit-button";
import { EmptyState } from "@/components/empty-state";
import { useHospital } from "@/components/hospital-provider";
import { PageHeader } from "@/components/page-header";
import { SearchInput } from "@/components/search-input";
import { ServiceFormDialog } from "@/components/service-form-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatPrice, matchesSearch } from "@/lib/helpers";
import type { Service } from "@/lib/types";

export default function ServicesPage() {
  const { deleteItem } = useData();
  const { hospital, services } = useHospital();
  const [search, setSearch] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selected, setSelected] = useState<Service | null>(null);

  const filteredServices = services.filter((s) =>
    matchesSearch(search, [s.name, s.category])
  );

  function openForm(service: Service | null) {
    setSelected(service);
    setIsFormOpen(true);
  }

  function handleDelete(service: Service) {
    deleteItem("services", service.id);
    toast.success("Service deleted");
  }

  return (
    <>
      <PageHeader title="Services" description="Services of this hospital.">
        <Button onClick={() => openForm(null)}>
          <Plus /> Add service
        </Button>
      </PageHeader>

      <SearchInput
        value={search}
        onChange={setSearch}
        placeholder="Search by name or category"
      />

      {filteredServices.length === 0 ? (
        <EmptyState title={search ? "No services found" : "No services yet"} />
      ) : (
        <div className="overflow-hidden rounded-2xl border shadow-sm">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredServices.map((service) => (
                <TableRow key={service.id}>
                  <TableCell className="font-medium">{service.name}</TableCell>
                  <TableCell>{service.category}</TableCell>
                  <TableCell>{formatPrice(service.price)}</TableCell>
                  <TableCell>
                    <Badge variant={service.active ? "default" : "secondary"}>
                      {service.active ? "Active" : "Inactive"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <EditButton
                      name={service.name}
                      onClick={() => openForm(service)}
                    />
                    <DeleteDialog
                      name={service.name}
                      onDelete={() => handleDelete(service)}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {isFormOpen && (
        <ServiceFormDialog
          hospitalId={hospital.id}
          service={selected}
          onClose={() => setIsFormOpen(false)}
        />
      )}
    </>
  );
}
