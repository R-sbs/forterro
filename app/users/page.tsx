import UsersTable from "../components/UsersTable";
import { getUsers } from "../services/userApi";

const UsersPage = async () => {
  const users = await getUsers();
  return (
    <div className="">
      <UsersTable users={users} />
    </div>
  );
};

export default UsersPage;
