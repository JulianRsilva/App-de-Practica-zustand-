import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Post, User } from '../types';

type Store = {
    posts: Post[];
    user: User | null;
    addPost: (post: Post) => void;
    deletePost: (id: number) => void;
    setUser: (user: User) => void;
    logout: () => void;
};

export const useStore = create(
    persist<Store>(
        (set) => ({
        posts: [],
        user: null,
        addPost: (post) => set((state) => ({ posts: [...state.posts, post] })),
        deletePost: (id) => set((state) => ({ posts: state.posts.filter((p) => p.id !== id) })),
        setUser: (user) => set({ user }),
        logout: () => set({ user: null }),
        }),
        { name: 'app-storage' }
    )
);
