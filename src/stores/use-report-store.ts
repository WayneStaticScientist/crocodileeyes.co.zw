import axios from "axios";
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
export type Messages = {
  user: string;
  status: string;
  message: string;
  sentiment: string;
  timestamp: string;
};
export type Report = {
  totalMessages: number;
  totalNeutralMessages: number;
  totalPositiveMessages: number;
  totalNegativeMessages: number;
};
export const useReportStore = create<{
  page: number;
  report?: Report;
  list: Messages[];
  totalPages: number;
  loadingReport: boolean;
  loadingMessages: boolean;
  fetchReports: () => void;
  fetchMessages: (page: number) => void;
}>()(
  immer((set) => ({
    list: [],
    page: 1,
    totalPages: 1,
    loadingReport: false,
    loadingMessages: false,
    fetchMessages: async (page: number) => {
      try {
        set((state) => {
          state.loadingReport = true;
        });
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/croco/pages?page=${page}`
        );
        set((state) => {
          state.loadingReport = false;
          state.report = response.data.data;
          state.page = response.data.page;
          state.totalPages = response.data.totalPages;
        });
      } catch (error) {
        console.log(error);
      }
    },
    fetchReports: async () => {
      try {
        set((state) => {
          state.loadingReport = true;
        });
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/croco/reports`
        );
        set((state) => {
          state.loadingReport = false;
          state.report = response.data;
        });
      } catch (error) {
        console.log(error);
      }
    },
  }))
);
