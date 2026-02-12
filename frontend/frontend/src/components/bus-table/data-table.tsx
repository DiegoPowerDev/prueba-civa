import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  getFilteredRowModel,
  getSortedRowModel,
} from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import type { ColumnDef, SortingState } from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import { Input } from "../ui/input";
import { useBusStore } from "@/store/busStore";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
}

import { type Bus } from "@/types/types";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
}

export function DataTable({ columns }: DataTableProps<Bus, any>) {
  const { data, page, setPage, maxPage, loading, size, setSize, fetchBuses } =
    useBusStore();
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState("");

  useEffect(() => {
    fetchBuses();
  }, [page, size]);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    state: {
      globalFilter,
      sorting,
    },
  });

  return (
    <div className="w-full h-full p-4">
      <div className="bg-white min-h-[calc(100vh-300px)] w-[calc(100vw-100px)] rounded-md p-4 border-4 border-violet-500 overflow-hidden">
        <div className="flex items-center justify-center py-4">
          <Input
            placeholder="Buscar..."
            value={globalFilter ?? ""}
            onChange={(event) => setGlobalFilter(event.target.value)}
            className="max-w-sm border-gray-400"
          />
        </div>

        <div className="overflow-hidden">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead
                      key={header.id}
                      className="bg-violet-100 text-center"
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>

            <TableBody>
              {!loading ? (
                table.getRowModel().rows.length ? (
                  table.getRowModel().rows.map((row) => (
                    <TableRow
                      key={row.id}
                      data-state={row.getIsSelected() && "selected"}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id}>
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={columns.length}
                      className="h-24 text-center"
                    >
                      No se encontró datos.
                    </TableCell>
                  </TableRow>
                )
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    className="h-24 text-center"
                  >
                    <div className="flex justify-center items-center h-24">
                      <div className="w-8 h-8 border-4 border-gray-300 border-t-violet-500 rounded-full animate-spin"></div>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="grid grid-rows-1 grid-cols-3 space-x-2 py-4 w-full">
          <div className="col-start-2 flex justify-center items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              className="border-gray-400"
              disabled={page <= 0}
              onClick={() => setPage(page - 1)}
            >
              <ChevronLeft /> Previous
            </Button>

            <Button
              variant="outline"
              size="sm"
              className="border-gray-400"
              disabled={page + 1 >= maxPage}
              onClick={() => setPage(page + 1)}
            >
              Next <ChevronRight />
            </Button>
          </div>

          <div className="flex items-center justify-end space-x-2 col-start-3 pr-8">
            <select
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="border rounded p-2 border-gray-400"
            >
              {[5, 10, 20, 50].map((pageSize) => (
                <option key={pageSize} value={pageSize}>
                  {pageSize}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
