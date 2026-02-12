import { useEffect } from "react";
import "./App.css";
import { columns } from "@/components/bus-table/columns";
import { DataTable } from "@/components/bus-table/data-table";
import { useBusStore } from "./store/busStore";

function App() {
  const { fetchBuses } = useBusStore();

  useEffect(() => {
    fetchBuses();
  }, [fetchBuses]);

  return (
    <div className="w-scree min-h-screen bg-[#9837ad] flex items-center justify-center py-4">
      <div className=" h-full flex items-center justify-center">
        <DataTable columns={columns} />
      </div>
    </div>
  );
}

export default App;
