"use client";

import { createContext, use, useContext, useEffect, useState } from "react";
import { browser } from "react-dom";
import { toast } from "sonner";
import { demoData } from "@/lib/demo-data";
import { deleteFile } from "@/lib/files";
import type { AppData } from "@/lib/types";

const STORAGE_KEY = "pli-hospital-data";
const CUSTOMER_KEY = "pli-hospital-customer";

// The save functions return false when the storage is full
type DataContextType = {
  data: AppData;
  addItem: <K extends keyof AppData>(key: K, item: AppData[K][number]) => boolean;
  updateItem: <K extends keyof AppData>(key: K, item: AppData[K][number]) => boolean;
  saveMany: <K extends keyof AppData>(key: K, items: AppData[K][number][]) => boolean;
  deleteItem: (key: keyof AppData, id: string) => boolean;
  deleteHospital: (hospitalId: string) => void;
  deleteOrganization: (organizationId: string) => void;
  customerId: string;
  setCustomerId: (patientId: string) => void;
};

const DataContext = createContext<DataContextType | null>(null);

function readData(): AppData {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return demoData;

  try {
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed.organizations)) return demoData;

    // Data saved by an older version may not have the newer lists
    const data = { ...parsed };
    for (const key of Object.keys(demoData)) {
      if (!Array.isArray(data[key])) data[key] = [];
    }
    return data;
  } catch {
    return demoData;
  }
}

// Removes the hospitals and everything that belongs to them
function removeHospitals(data: AppData, hospitalIds: string[]): AppData {
  const keep = (item: { hospitalId: string }) =>
    !hospitalIds.includes(item.hospitalId);

  return {
    ...data,
    hospitals: data.hospitals.filter((h) => !hospitalIds.includes(h.id)),
    doctors: data.doctors.filter(keep),
    patients: data.patients.filter(keep),
    services: data.services.filter(keep),
    medicines: data.medicines.filter(keep),
    prescriptions: data.prescriptions.filter(keep),
    appointments: data.appointments.filter(keep),
    reports: data.reports.filter(keep),
  };
}

export function DataProvider({ children }: { children: React.ReactNode }) {
  // localStorage is not available on the server, so render only in the browser
  use(browser("The data is saved in localStorage."));

  const [data, setData] = useState(readData);
  const [customerId, setCustomerIdState] = useState(
    () => localStorage.getItem(CUSTOMER_KEY) ?? ""
  );

  // Keep the data same when the app is open in two tabs
  useEffect(() => {
    function handleStorage(event: StorageEvent) {
      if (event.key === STORAGE_KEY) setData(readData());
    }
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  // Every change goes through here: read the latest data, change it, save it
  function save(change: (latest: AppData) => AppData) {
    const newData = change(readData());
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
    } catch {
      toast.error("Not saved. The browser storage is full, delete some reports or photos.");
      return false;
    }
    setData(newData);
    return true;
  }

  function addItem<K extends keyof AppData>(key: K, item: AppData[K][number]) {
    return save((latest) => ({ ...latest, [key]: [...latest[key], item] }));
  }

  function updateItem<K extends keyof AppData>(key: K, item: AppData[K][number]) {
    return save((latest) => ({
      ...latest,
      [key]: latest[key].map((old) => (old.id === item.id ? item : old)),
    }));
  }

  // Updates the items that already exist and adds the others
  function saveMany<K extends keyof AppData>(key: K, items: AppData[K][number][]) {
    return save((latest) => {
      const ids = items.map((item) => item.id);
      const others = latest[key].filter((old) => !ids.includes(old.id));
      return { ...latest, [key]: [...others, ...items] };
    });
  }

  function deleteItem(key: keyof AppData, id: string) {
    return save((latest) => ({
      ...latest,
      [key]: latest[key].filter((item) => item.id !== id),
    }));
  }

  function deleteHospitals(hospitalIds: string[], organizationId?: string) {
    const reports = data.reports.filter((r) =>
      hospitalIds.includes(r.hospitalId)
    );
    const isSaved = save((latest) => ({
      ...removeHospitals(latest, hospitalIds),
      organizations: latest.organizations.filter(
        (o) => o.id !== organizationId
      ),
    }));
    if (isSaved) reports.forEach((report) => deleteFile(report.id));
  }

  function deleteHospital(hospitalId: string) {
    deleteHospitals([hospitalId]);
  }

  function deleteOrganization(organizationId: string) {
    const hospitalIds = data.hospitals
      .filter((h) => h.organizationId === organizationId)
      .map((h) => h.id);
    deleteHospitals(hospitalIds, organizationId);
  }

  function setCustomerId(patientId: string) {
    setCustomerIdState(patientId);
    try {
      localStorage.setItem(CUSTOMER_KEY, patientId);
    } catch {
      // Storage is full. The choice still works until the page is closed.
    }
  }

  return (
    <DataContext.Provider
      value={{
        data,
        addItem,
        updateItem,
        saveMany,
        deleteItem,
        deleteHospital,
        deleteOrganization,
        customerId,
        setCustomerId,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) throw new Error("useData must be used inside DataProvider");
  return context;
}
