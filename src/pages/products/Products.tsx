import "./products.scss";
import { GridColDef } from "@mui/x-data-grid";
import Add from "../../components/add/Add";
import DataTable from "../../components/dataTable/DataTable";
import "./products.scss";
import { products } from "../../data";
import { useState } from "react";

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
    field: "title",
    type: "string",
    headerName: "Product name",
    width: 150,
  },
  {
    field: "color",
    type: "string",
    headerName: "Color",
    width: 150,
    flex: 1,
  },
  {
    field: "price",
    type: "string",
    headerName: "Price",
    width: 200,
  },
  {
    field: "producer",
    type: "string",
    headerName: "Producer",
    width: 200,
  },
  {
    field: "createdAt",
    headerName: "Created At",
    width: 200,
    type: "string",
  },
];

const Products = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="products">
      <div className="info">
        <h1>Product</h1>
        <button className="addProduct" onClick={() => setOpen(true)}>
          Add Product
        </button>
      </div>
      <DataTable
        slug="product"
        columns={columns}
        rows={products.data}
        fieldTitle={products.field}
        statusTitle={products.header}
      />
      {open && <Add setOpen={setOpen} slug={"product"} columns={columns} />}
    </div>
  );
};

export default Products;
