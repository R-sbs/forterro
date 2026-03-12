import { getUserById } from "@/app/services/userApi"

interface Props {
  params: {
    id: string
  }
}

export default async function UserDetails({ params }: {params: Promise<{ id: string }>}) {
  
  try {
    const { id } = await params;
    const user = await getUserById(id)

    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">
          {user.firstName} {user.lastName}
        </h1>

        <div className="space-y-2">
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Age:</strong> {user.age}</p>
          <p><strong>Gender:</strong> {user.gender}</p>

          <p><strong>Company:</strong> {user.company.name}</p>
          <p><strong>Department:</strong> {user.company.department}</p>
          <p><strong>Title:</strong> {user.company.title}</p>

          <p>
            <strong>Address:</strong> {user.address.city}, {user.address.state}
          </p>
        </div>
      </div>
    )

  } catch {
    return <p>User not found</p>
  }
}