import { create } from 'zustand'

export const useStore = create((set, get) => ({
  // User state
  user: null,
  isAuthenticated: false,
  
  // Projects state
  projects: [],
  currentProject: null,
  
  // Editor state
  selectedElement: null,
  isDragging: false,
  
  // AI state
  isGenerating: false,
  generationHistory: [],
  
  // Actions
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  
  setProjects: (projects) => set({ projects }),
  
  setCurrentProject: (project) => set({ currentProject: project }),
  
  addProject: (project) => set((state) => ({
    projects: [...state.projects, project]
  })),
  
  updateProject: (projectId, updates) => set((state) => ({
    projects: state.projects.map(p => 
      p.id === projectId ? { ...p, ...updates } : p
    ),
    currentProject: state.currentProject?.id === projectId 
      ? { ...state.currentProject, ...updates }
      : state.currentProject
  })),
  
  setSelectedElement: (element) => set({ selectedElement: element }),
  
  setIsDragging: (isDragging) => set({ isDragging }),
  
  setIsGenerating: (isGenerating) => set({ isGenerating }),
  
  addToGenerationHistory: (generation) => set((state) => ({
    generationHistory: [generation, ...state.generationHistory]
  })),
}))