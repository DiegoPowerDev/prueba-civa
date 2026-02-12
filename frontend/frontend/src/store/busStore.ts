import { create } from "zustand";
import type { Bus } from "@/types/types";

const user = import.meta.env.VITE_USER;
const apiUrl = import.meta.env.VITE_API_URL;

interface BusState {
  data: Bus[];
  page: number;
  size: number;
  dataBus: Bus | null;
  maxPage: number;
  loading: boolean;
  loadingBus: boolean;
  totalElements: number;
  setPage: (page: number) => void;
  setSize: (size: number) => void;
  fetchBuses: () => Promise<void>;
  setDataBus: (id: number) => Promise<void>;
}

export const useBusStore = create<BusState>((set, get) => ({
  data: [],
  dataBus: null,
  page: 0,
  size: 10,
  maxPage: 0,
  totalElements: 0,
  loading: false,
  loadingBus: false,

  setPage: (page) => {
    const { maxPage } = get();
    if (page >= 0 && page < maxPage) {
      set({ page });
      get().fetchBuses();
    }
  },

  setSize: async (size) => {
    set({ size, page: 0 });
    await get().fetchBuses();
  },

  setDataBus: async (id: number) => {
    set({ loadingBus: true });
    try {
      const res = await fetch(`${apiUrl}/bus/${id}`, {
        headers: {
          Authorization: "Basic " + btoa(user),
        },
      });

      if (!res.ok) throw new Error("Error fetching bus");

      const bus: Bus = await res.json();
      set({ dataBus: bus, loadingBus: false });
    } catch (error) {
      console.error("Error cargando bus", error);
      set({ loadingBus: false });
    }
  },

  fetchBuses: async () => {
    const { page, size } = get();
    set({ loading: true });

    try {
      const resData = await fetch(`${apiUrl}/bus?page=${page}&size=${size}`, {
        headers: {
          Authorization: "Basic " + btoa(user),
        },
      });
      const buses = await resData.json();

      const resCount = await fetch(`${apiUrl}/bus/count`, {
        headers: { Authorization: "Basic " + btoa(user) },
      });
      const jsonCount = await resCount.json();
      const totalElements = jsonCount.totalElements;

      set({
        data: buses,
        totalElements,
        maxPage: Math.ceil(totalElements / size),
        loading: false,
      });
    } catch (error) {
      console.error("Error cargando buses", error);
      set({ loading: false });
    }
  },
}));
