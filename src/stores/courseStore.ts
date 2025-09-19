import axiosInstance from "@/utils/axiosInstance"
import { defineStore } from "pinia"


export interface ICourse {
    id: string
    name: string
    slug: string
    title: string
    image: string
    description: string
    startDate: string
    endDate: string
    duration: number
    tags: string[]
    price: number
    link: string
    schedule: Schedule
    content: Content[]
    required: string[]
    teams: any[]
    active: boolean
    sortOrder: number
    createdAt: string
    updatedAt: string
}

export interface Schedule {
    startDate: string
    days: string
    time: string
    address: string
}

export interface Content {
    title: string
    description: string[]
}


export const useCourseStore = defineStore('courseStore', {
    state: () => ({
        courses: [] as ICourse[],
        isLoading: false,

    }),
    actions: {
        async fetchCourses() {
            try {
                this.isLoading = true;
                const res = await axiosInstance.get('/courses');
                this.courses = res.data?.data?.courses || [];
            } catch (er) {
            } finally {
                this.isLoading = false;
            }
        },
        resetCourses: function () {
            this.courses = [];
        }
    }
})