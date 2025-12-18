// DataTable.tsx

import "./dataTable.scss";
import { Link } from "react-router-dom";
import {
  DataGrid,
  GridColDef,
  GridToolbarContainer,
  GridToolbarExport,
  GridToolbarQuickFilter,
  GridRenderCellParams,
} from "@mui/x-data-grid";
import {
  DeleteOutlineOutlined,
  ModeEditOutlineOutlined,
  RemoveRedEyeOutlined,
} from "@mui/icons-material";
import { useMutation, useQueryClient } from "@tanstack/react-query";

function CustomToolbar() {
  return (
    <GridToolbarContainer>
      <GridToolbarQuickFilter debounceMs={500} />
      <GridToolbarExport />
    </GridToolbarContainer>
  );
}

type Props = {
  columns: GridColDef[];
  rows: object[];
  slug: string;
  fieldTitle?: string;
  statusTitle?: string;
};

const DataTable = (props: Props) => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (id: number) => {
      return fetch(`http://localhost:8080/api/${props.slug}/${id}`, {
        method: "DELETE",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [`all${props.slug}`],
      });
    },
    onError: (error) => {
      console.error("Gagal menghapus:", error);
    },
  });
  const handleDelete = (id: number) => {
    mutation.mutate(id);
    console.log(id);
  };

  const statusColumn: GridColDef = {
    field: props.fieldTitle ?? "",
    headerName: props.statusTitle ?? "",
    width: 120,
    renderCell: (params: GridRenderCellParams) => {
      const key = props.fieldTitle;
      if (!key) return null;

      const isActive = params.row[key];

      const labels: Record<string, string> = {
        product: isActive ? "In Stock" : "No Stock",
        default: isActive ? "Active" : "Inactive",
      };

      return (
        <div className={`status-badge ${isActive ? "active" : "inactive"}`}>
          {labels[props.slug] || labels.default}
        </div>
      );
    },
  };

  const actionColumn: GridColDef = {
    field: "actions",
    headerName: "Actions",
    width: 150,
    renderCell: (params) => {
      return (
        <div className="actions">
          <div className="view">
            <Link to={`/${props.slug}/${params.row.id}`}>
              <ModeEditOutlineOutlined />
            </Link>
          </div>
          <div className="edit">
            <Link to={`/${props.slug}/${params.row.id}`}>
              <RemoveRedEyeOutlined />
            </Link>
          </div>
          <div className="delete" onClick={() => handleDelete(params.row.id)}>
            <DeleteOutlineOutlined />
          </div>
        </div>
      );
    },
  };

  return (
    <div className="dataTable">
      <DataGrid
        autoHeight
        className="dataGrid"
        rows={props.rows}
        columns={[...props.columns, statusColumn, actionColumn]}
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: 10,
            },
          },
        }}
        slots={{ toolbar: CustomToolbar }}
        slotProps={{
          toolbar: {
            showQuickFilter: true,
            quickFilterProps: { debounceMs: 500 },
          },
        }}
        pageSizeOptions={[5, 10, 20]}
        checkboxSelection
        disableColumnFilter
        disableDensitySelector
        disableColumnSelector
      />
    </div>
  );
};

export default DataTable;
