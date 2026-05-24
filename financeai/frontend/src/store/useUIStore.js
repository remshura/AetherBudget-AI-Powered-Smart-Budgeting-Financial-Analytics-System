import { create } from 'zustand';

const useUIStore = create((set) => ({
  sidebarOpen: true,
  mobileSidebarOpen: false,
  modalOpen: null,
  modalData: null,

  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  toggleMobileSidebar: () => set((s) => ({ mobileSidebarOpen: !s.mobileSidebarOpen })),
  closeMobileSidebar: () => set({ mobileSidebarOpen: false }),

  openModal: (name, data = null) => set({ modalOpen: name, modalData: data }),
  closeModal: () => set({ modalOpen: null, modalData: null })
}));

export default useUIStore;
