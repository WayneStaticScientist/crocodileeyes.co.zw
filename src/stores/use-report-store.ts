import axios from "axios";
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
export type Messages = {
  link: string;
  user: string;
  status: string;
  message: string;
  sentiment: string;
  timestamp: string;
};
export type Report = {
  totalMessages: number;
  totalNeutralMessage: number;
  totalPositiveMessage: number;
  totalNegativeMessage: number;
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
          `${process.env.NEXT_PUBLIC_URL}/croco/pages?page=${page}`
        );
        set((state) => {
          state.loadingReport = false;
          state.list = response.data.data;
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
          `${process.env.NEXT_PUBLIC_URL}/croco/reports`
        );
        set((state) => {
          state.loadingReport = false;
          state.report = response.data;
          console.log(state.report);
        });
      } catch (error) {
        console.log(error);
      }
    },
  }))
);
