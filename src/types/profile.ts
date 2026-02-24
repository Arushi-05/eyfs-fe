export type Habit = {
    id: string
    name: string
}

export type UserProfile = {
    id: string
    name: string
    email: string
    habits: Habit[]
}