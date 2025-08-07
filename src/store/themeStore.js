import { create } from "zustand";
import { persist } from "zustand/middleware";

const useThemeStore = create(
  // persist: 상태를 로컬에 저장. 새로고침 해도 값 고정(백엔드까지 가지 않고 프론트에서 해결)
  persist(
    (set) => ({
      theme: "light",
      toggleTheme: () => {
        set((state) => ({ theme: state.theme === "light" ? "dark" : "light" }));
      },
    }),
    {
      // localStorage 키 이름
      name: "theme-storage",
    }
  )
);

export default useThemeStore;
