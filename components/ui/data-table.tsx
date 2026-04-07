"use client";

import { useDeferredValue, useEffect, useState } from "react";
import {
  type ColumnDef,
  type ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  type RowSelectionState,
  type SortingState,
  useReactTable
} from "@tanstack/react-table";
import { ArrowUpDown, ChevronLeft, ChevronRight, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type FilterOption = {
  label: string;
  value: string;
};

type DataTableProps<TData, TValue> = {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  searchKey?: string;
  searchPlaceholder?: string;
  filterKey?: string;
  filterOptions?: FilterOption[];
  bulkActionLabel?: string;
  onBulkAction?: (rows: TData[]) => void;
};

export function DataTable<TData, TValue>({
  columns,
  data,
  searchKey,
  searchPlaceholder = "Search...",
  filterKey,
  filterOptions = [],
  bulkActionLabel,
  onBulkAction
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);

  const selectionColumn: ColumnDef<TData> = {
    id: "select",
    header: ({ table }) => (
      <input
        aria-label="Select all rows"
        checked={table.getIsAllPageRowsSelected()}
        className="size-4 rounded border-border"
        onChange={(event) => table.toggleAllPageRowsSelected(event.target.checked)}
        type="checkbox"
      />
    ),
    cell: ({ row }) => (
      <input
        aria-label="Select row"
        checked={row.getIsSelected()}
        className="size-4 rounded border-border"
        onChange={(event) => row.toggleSelected(event.target.checked)}
        type="checkbox"
      />
    ),
    enableSorting: false,
    enableHiding: false
  };

  const table = useReactTable({
    data,
    columns: [selectionColumn, ...columns],
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onRowSelectionChange: setRowSelection,
    enableRowSelection: true,
    state: {
      sorting,
      columnFilters,
      rowSelection
    }
  });

  useEffect(() => {
    if (!searchKey) return;
    table.getColumn(searchKey)?.setFilterValue(deferredSearch);
  }, [deferredSearch, searchKey, table]);

  const selectedRows = table.getFilteredSelectedRowModel().rows.map((row) => row.original);
  const filterValue = filterKey ? ((table.getColumn(filterKey)?.getFilterValue() as string) ?? "all") : "all";

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          {searchKey ? (
            <div className="relative w-full sm:max-w-sm">
              <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                className="pl-11"
                onChange={(event) => setSearch(event.target.value)}
                placeholder={searchPlaceholder}
                value={search}
              />
            </div>
          ) : null}
          {filterKey && filterOptions.length ? (
            <select
              className="h-11 rounded-xl border border-border/70 bg-card/70 px-4 text-sm outline-none transition-all focus:border-primary/70 focus:ring-4 focus:ring-primary/10"
              onChange={(event) =>
                table
                  .getColumn(filterKey)
                  ?.setFilterValue(event.target.value === "all" ? undefined : event.target.value)
              }
              value={filterValue}
            >
              <option value="all">All statuses</option>
              {filterOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          ) : null}
        </div>
        {bulkActionLabel && onBulkAction ? (
          <Button
            disabled={selectedRows.length === 0}
            onClick={() => onBulkAction(selectedRows)}
            variant="outline"
          >
            {bulkActionLabel}
            <Badge variant="secondary" className="ml-1">
              {selectedRows.length}
            </Badge>
          </Button>
        ) : null}
      </div>

      <div className="overflow-hidden rounded-[1.75rem] border border-border/70">
        <Table>
          <TableHeader className="bg-muted/30">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder ? null : header.column.getCanSort() ? (
                      <button
                        className="flex items-center gap-2 text-left"
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        <ArrowUpDown className="size-3.5" />
                      </button>
                    ) : (
                      flexRender(header.column.columnDef.header, header.getContext())
                    )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell className="h-24 text-center text-muted-foreground" colSpan={columns.length + 1}>
                  No records found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          {selectedRows.length} of {table.getFilteredRowModel().rows.length} row(s) selected
        </p>
        <div className="flex items-center gap-2">
          <Button
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
            size="sm"
            variant="outline"
          >
            <ChevronLeft className="size-4" />
          </Button>
          <span>
            Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
          </span>
          <Button
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
            size="sm"
            variant="outline"
          >
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
