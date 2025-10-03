import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import ColSelectButton from "./ColSelectButton";
import { useState } from "react";

export type TableRow = {
  idx: number;
  id: number;
  title: string;
  place_of_origin: string;
  artist_display: string;
  inscriptions: string;
  date_start: string | number;
  date_end: string | number;
};

interface TableProps {
  data: TableRow[];
  totalRecords: number;
  first: number;
  onPage: (e: any) => void;
}

const Table: React.FC<TableProps> = ({ data, totalRecords, first, onPage }) => {
  const [page, setPage] = useState<number>(1);
  const [selectedGlobalIndices, setSelectedGlobalIndices] = useState<
    Set<number>
  >(new Set());

  const handleCustomSelect = (count: number) => {
    const newIndices = new Set<number>();
    const startGlobal = (page - 1) * 12;
    for (let i = 0; i < count; i++) {
      newIndices.add(startGlobal + i);
    }
    setSelectedGlobalIndices(newIndices);
  };

  const getGlobalIndex = (idx: number) => {
    return (page - 1) * 12 + idx;
  };

  const selectedRows = data.filter((row) =>
    selectedGlobalIndices.has(getGlobalIndex(row.idx))
  );

  const handleSelectionChange = (e: any) => {
    const newSelected = new Set(selectedGlobalIndices);

    if (e.type === "checkbox") {
      const globalIdx = getGlobalIndex(e.value.idx);
      if (selectedGlobalIndices.has(globalIdx)) {
        newSelected.delete(globalIdx);
      } else {
        newSelected.add(globalIdx);
      }
    } else if (e.type === "all") {
      if (e.value.length > 0) {
        data.forEach((row) => newSelected.add(getGlobalIndex(row.idx)));
      } else {
        data.forEach((row) => newSelected.delete(getGlobalIndex(row.idx)));
      }
    }

    setSelectedGlobalIndices(newSelected);
  };

  return (
    <DataTable
      value={data}
      paginator
      lazy
      first={first}
      rows={12}
      totalRecords={totalRecords}
      onPage={(e) => {
        setPage(e.page ? e.page + 1 : 1);
        onPage(e);
      }}
      tableStyle={{ minWidth: "50rem" }}
      className="rounded-xl overflow-hidden border border-gray-200"
      selection={selectedRows}
      onSelectionChange={handleSelectionChange}
      selectionMode="multiple"
      dataKey="idx"
    >
      <Column
        selectionMode="multiple"
        header={<ColSelectButton onCustomSelect={handleCustomSelect} />}
        headerStyle={{ width: "2rem" }}
      />
      <Column field="title" header="Title" style={{ width: "20%" }} />
      <Column
        field="place_of_origin"
        header="Place of Origin"
        style={{ width: "20%" }}
      />
      <Column field="artist_display" header="Artist" style={{ width: "20%" }} />
      <Column
        field="inscriptions"
        header="Inscriptions"
        style={{ width: "20%" }}
      />
      <Column field="date_start" header="Date Start" style={{ width: "20%" }} />
      <Column field="date_end" header="Date End" style={{ width: "20%" }} />
    </DataTable>
  );
};

export default Table;
