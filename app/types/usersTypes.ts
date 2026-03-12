export interface Company {
  name: string
  department: string
  title: string
}

export interface Address {
  city: string
  state: string
}

export interface User {
  id: number
  firstName: string
  lastName: string
  username: string
  email: string
  phone: string
  age: number
  gender: string
  company: Company
  address: Address
}

export interface UsersResponse {
  users: User[]
}