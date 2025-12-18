import { GridColDef } from "@mui/x-data-grid";
import DataTable from "../../components/dataTable/DataTable";
import "./users.scss";
import { useState } from "react";
import Add from "../../components/add/Add";
import { useQuery } from "@tanstack/react-query";

const columns: GridColDef[] = [
  { field: "id", headerName: "ID", width: 90 },
  {
    field: "img",
    headerName: "Avatar",
    width: 100,
    renderCell: (params) => {
      return <img src={params.row.img || "/noavatar.png"} alt="" />;
    },
  },
  {
    field: "firstName",
    type: "string",
    headerName: "First name",
    width: 150,
  },
  {
    field: "lastName",
    type: "string",
    headerName: "Last name",
    width: 150,
    flex: 1,
  },
  {
    field: "email",
    type: "string",
    headerName: "Email",
    width: 200,
  },
  {
    field: "phone",
    type: "string",
    headerName: "Phone",
    width: 200,
  },
  {
    field: "createdAt",
    headerName: "Created At",
    width: 200,
    type: "string",
  },
];

const Users = () => {
  const [open, setOpen] = useState(false);

  const { isLoading, error, data } = useQuery({
    queryKey: ["allUsers"],
    queryFn: () =>
      fetch("http://localhost:8080/api/users").then((res) => res.json()),
  });

  return (
    <div className="users">
      <div className="info">
        <h1>Users</h1>
        <button className="addUser" onClick={() => setOpen(true)}>
          Add user
        </button>
      </div>
      {isLoading ? (
        <div>Loading...</div>
      ) : (
        <DataTable
          slug="user"
          columns={columns}
          rows={data.data}
          fieldTitle={data.field}
          statusTitle={data.header}
        />
      )}
      {open && <Add setOpen={setOpen} slug={"user"} columns={columns} />}
      {error && <div>Error: {error.message}</div>}
    </div>
  );
};

export default Users;
