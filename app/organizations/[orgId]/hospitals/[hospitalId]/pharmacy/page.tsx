"use client";

import { useState } from "react";
import { Pencil, Plus, Upload } from "lucide-react";
import { toast } from "sonner";
import { useData } from "@/components/data-provider";
import { DeleteDialog } from "@/components/delete-dialog";
import { EditButton } from "@/components/edit-button";
import { EmptyState } from "@/components/empty-state";
import { HospitalFormDialog } from "@/components/hospital-form-dialog";
import { useHospital } from "@/components/hospital-provider";
import { MedicineFormDialog } from "@/components/medicine-form-dialog";
import { MedicineImportDialog } from "@/components/medicine-import-dialog";
import { PageHeader } from "@/components/page-header";
import { SearchInput } from "@/components/search-input";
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
import {
  formatDate,
  formatPrice,
  getToday,
  matchesSearch,
} from "@/lib/helpers";
import type { Medicine } from "@/lib/types";

export default function PharmacyPage() {
  const { deleteItem } = useData();
  const { hospital, medicines } = useHospital();
  const [search, setSearch] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isHospitalFormOpen, setIsHospitalFormOpen] = useState(false);
  const [isImportOpen, setIsImportOpen] = useState(false);
  const [selected, setSelected] = useState<Medicine | null>(null);

  const today = getToday();
  const filteredMedicines = medicines.filter((m) =>
    matchesSearch(search, [m.name, m.type, m.manufacturer])
  );

  function openForm(medicine: Medicine | null) {
    setSelected(medicine);
    setIsFormOpen(true);
  }

  function handleDelete(medicine: Medicine) {
    deleteItem("medicines", medicine.id);
    toast.success("Medicine deleted");
  }

  // Pharmacy details are part of the hospital form
  const hospitalForm = isHospitalFormOpen && (
    <HospitalFormDialog
      organizationId={hospital.organizationId}
      hospital={hospital}
      onClose={() => setIsHospitalFormOpen(false)}
    />
  );

  if (!hospital.hasPharmacy) {
    return (
      <>
        <EmptyState
          title="This hospital has no pharmacy"
          description="Turn on the pharmacy in the hospital details to manage medicines."
        >
          <Button onClick={() => setIsHospitalFormOpen(true)}>
            Edit hospital
          </Button>
        </EmptyState>
        {hospitalForm}
      </>
    );
  }

  return (
    <>
      <PageHeader
        title={hospital.pharmacy.name}
        description={`Licence no: ${hospital.pharmacy.licenceNo} | Phone: ${
          hospital.pharmacy.phone || "-"
        }`}
      >
        <Button variant="outline" onClick={() => setIsHospitalFormOpen(true)}>
          <Pencil /> Edit details
        </Button>
        <Button variant="outline" onClick={() => setIsImportOpen(true)}>
          <Upload /> Import CSV
        </Button>
        <Button onClick={() => openForm(null)}>
          <Plus /> Add medicine
        </Button>
      </PageHeader>

      <SearchInput
        value={search}
        onChange={setSearch}
        placeholder="Search by name, type or manufacturer"
      />

      {filteredMedicines.length === 0 ? (
        <EmptyState title={search ? "No medicines found" : "No medicines yet"} />
      ) : (
        <div className="overflow-hidden rounded-2xl border shadow-sm">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Manufacturer</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Expiry</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMedicines.map((medicine) => (
                <TableRow key={medicine.id}>
                  <TableCell>
                    <p className="font-medium">{medicine.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {medicine.strength}
                    </p>
                  </TableCell>
                  <TableCell>{medicine.type}</TableCell>
                  <TableCell>{medicine.manufacturer || "-"}</TableCell>
                  <TableCell>{formatPrice(medicine.price)}</TableCell>
                  <TableCell>
                    {medicine.stock === 0 ? (
                      <Badge variant="destructive">Out of stock</Badge>
                    ) : (
                      medicine.stock
                    )}
                  </TableCell>
                  <TableCell>
                    {formatDate(medicine.expiryDate)}{" "}
                    {medicine.expiryDate < today && (
                      <Badge variant="destructive">Expired</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <EditButton
                      name={medicine.name}
                      onClick={() => openForm(medicine)}
                    />
                    <DeleteDialog
                      name={medicine.name}
                      onDelete={() => handleDelete(medicine)}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {isFormOpen && (
        <MedicineFormDialog
          hospitalId={hospital.id}
          medicine={selected}
          onClose={() => setIsFormOpen(false)}
        />
      )}
      {isImportOpen && (
        <MedicineImportDialog
          hospitalId={hospital.id}
          medicines={medicines}
          onClose={() => setIsImportOpen(false)}
        />
      )}
      {hospitalForm}
    </>
  );
}
