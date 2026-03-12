import { User } from "../types/usersTypes";
import Link from "next/link";

export const apiUrl = `https://dummyjson.com/users`;
export const LIMIT = 50;

interface props {
  users: User[];
}

const UsersTable = ({ users }: props) => {
  return (
    <>
      

          <table className="w-full border max-w-[90vw] mx-auto my-14">
            <thead>
              <tr className="">
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Company</th>
                <th>Department</th>
                <th>Title</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border">
                  <td className="text-blue-600">
                    <Link href={`/users/${user.id}`}>
                      {user.firstName} {user.lastName}
                    </Link>
                  </td>

                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>{user.company.name}</td>
                  <td>{user.company.department}</td>
                  <td>{user.company.title}</td>
                </tr>
              ))}
            </tbody>
          </table>
        
      
    </>
  );
};

export default UsersTable;
