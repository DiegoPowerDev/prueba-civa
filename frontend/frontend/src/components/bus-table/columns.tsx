import type { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown, CheckCircle, XCircle } from "lucide-react";
import { Button } from "../ui/button";
import type { Bus } from "@/types/types";
import BusDialog from "./bus-dialog";

export const columns: ColumnDef<Bus>[] = [
  {
    accessorKey: "id",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Id
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
  },
  {
    accessorKey: "numeroBus",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Número de bus
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
  },
  {
    accessorKey: "placa",
    header: () => <div className="">Placa</div>,
  },
  {
    accessorKey: "fechaCreacion",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Fecha de creación
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      const rawDate = row.getValue("fechaCreacion") as string;
      const date = new Date(rawDate);

      return (
        <span>
          {date.toLocaleString("es-ES", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      );
    },
  },
  {
    accessorKey: "caracteristicas",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Características
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => (
      <div className="max-w-[200px] truncate overflow-hidden text-ellipsis">
        {row.getValue("caracteristicas")}
      </div>
    ),
  },

  {
    accessorKey: `marca.nombre`,
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Marca de bus
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
  },
  {
    accessorKey: "activo",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Estado
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      const activo = row.getValue("activo") as boolean;

      return activo ? (
        <span className="flex items-center text-green-600">
          <CheckCircle size={18} className="mr-1" /> Activo
        </span>
      ) : (
        <span className="flex items-center text-red-600">
          <XCircle size={18} className="mr-1" /> Inactivo
        </span>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      return <BusDialog id={row.getValue("id")} />;
    },
  },
];
