import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useBusStore } from "@/store/busStore";
import { InfoCircle } from "tabler-icons-react";

interface Props {
  id: number;
}

export default function BusDialog(props: Props) {
  const { id } = props;
  const { dataBus, loadingBus, setDataBus } = useBusStore();

  const formatDate = (date: string) => {
    const formatedDate = new Date(date);
    return (
      <span>
        {formatedDate.toLocaleString("es-ES", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })}
      </span>
    );
  };

  return (
    <Dialog>
      <DialogTrigger className="flex items-center justify-center">
        <InfoCircle
          onClick={() => setDataBus(id)}
          className="hover:fill-[#cf4bec] hover:scale-115"
        />
      </DialogTrigger>

      <DialogContent className="h-5/12">
        <DialogHeader>
          <DialogTitle className="text-center">Bus</DialogTitle>
          <DialogDescription></DialogDescription>

          {!loadingBus && dataBus && (
            <div className="h-full flex flex-col w-full pt-8">
              <div className="grid grid-cols-2 justify-center">
                <span className="font-bold">ID: </span>
                <span>{dataBus.id}</span>
                <span className="font-bold">Número: </span>
                <span>{dataBus.numeroBus}</span>
                <span className="font-bold">Placa: </span>
                <span>{dataBus.placa}</span>
                <span className="font-bold">Fecha de creación: </span>
                <span>{formatDate(dataBus.fechaCreacion)}</span>
                <span className="font-bold">Características: </span>
                <span>{dataBus.caracteristicas}</span>
                <span className="font-bold">Marca: </span>
                <span>{dataBus.marca.nombre}</span>
                <span className="font-bold">Estado: </span>
                <span>{dataBus.estado ? "Activo" : "Inactivo"}</span>
              </div>
            </div>
          )}
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
