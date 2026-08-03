import React, { useState, useEffect } from "react";

// Subimos 2 niveles: de Produccion/ -> a pages/ -> a src/
import MainLayout from "../../components/layout/MainLayout";
import DataTable from "../../components/tables/DataTables";
import Loader from "../../components/common/Loader";
import Alert from "../../components/common/Alerta";
import ModalClasificacionManual from "./ModalClasificacionManual";

import { useFetch } from "../../hooks/useFetch";
import { produccionService } from "../../services/produccionServices";

import {
  CheckCircle2,
  Scale,
  AlertTriangle,
  Save,
  Sliders,
  History,
  QrCode,
} from "lucide-react";

// Función para determinar el tipo de huevo según su peso (g)
const obtenerCategoriaPorPeso = (peso) => {
  if (peso >= 78) return "Jumbo";
  if (peso >= 67) return "AAA";
  if (peso >= 60) return "AA";
  if (peso >= 53) return "A";
  if (peso >= 46) return "B";
  if (peso > 0) return "C";
  return null;
};

export default function Produccion() {
  const [loteSeleccionado, setLoteSeleccionado] = useState("Lote #3");
  const [pesoActual, setPesoActual] = useState(0.0);
  const [alerta, setAlerta] = useState(null);

  // Estado para el modal de clasificación manual
  const [isModalManualOpen, setIsModalManualOpen] = useState(false);

  // Carga de historial desde la API/Service
  const {
    data: historial,
    loading,
    error,
    refetch,
  } = useFetch(produccionService.getAll);

  // Resumen local de clasificación
  const [resumen, setResumen] = useState({
    Jumbo: 0,
    AAA: 0,
    AA: 0,
    A: 0,
    B: 0,
    C: 0,
  });

  const totalHuevos = Object.values(resumen).reduce(
    (acc, curr) => acc + curr,
    0,
  );

  // Definición de columnas para la DataTable reutilizable
  const columnas = [
    { header: "ID", accessor: "idClasificacion" },
    { header: "Lote", accessor: "idLote" },
    { header: "Fecha", accessor: "fecha" },
    {
      header: "Horario",
      render: (row) => `${row.horaInicio} - ${row.horaFin}`,
    },
    { header: "Recolector", accessor: "recolector" },
    { header: "Tipo", accessor: "tipoClasificacion" },
    {
      header: "Estado",
      render: (row) => (
        <span className="bg-emerald-50 text-emerald-600 px-2.5 py-1 rounded-full text-[11px] font-semibold">
          {row.estadoSesion}
        </span>
      ),
    },
    { header: "Jumbo", accessor: "jumbo" },
    { header: "AAA", accessor: "aaa" },
    { header: "AA", accessor: "aa" },
  ];

  // Función para capturar el peso y clasificar automáticamente desde la báscula
  const capturarPeso = () => {
    const pesoSimulado = Number((Math.random() * (85 - 40) + 40).toFixed(1));
    setPesoActual(pesoSimulado);

    const categoria = obtenerCategoriaPorPeso(pesoSimulado);
    if (categoria) {
      setResumen((prev) => ({
        ...prev,
        [categoria]: prev[categoria] + 1,
      }));
    }
  };

  // Función para recibir los datos ingresados manualmente en el Modal
  const handleGuardarClasificacionManual = (datosManuales) => {
    setResumen((prev) => ({
      ...prev,
      Jumbo: prev.Jumbo + Number(datosManuales.jumbo || 0),
      AAA: prev.AAA + Number(datosManuales.aaa || 0),
      AA: prev.AA + Number(datosManuales.aa || 0),
      A: prev.A + Number(datosManuales.a || 0),
      B: prev.B + Number(datosManuales.b || 0),
      C: prev.C + Number(datosManuales.c || 0),
    }));

    setAlerta({
      tipo: "success",
      mensaje: "Clasificación manual agregada al resumen actual.",
    });
  };

  // Escuchar tecla ESPACIO para clasificar automáticamente (solo si el modal no está abierto)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === "Space" && !isModalManualOpen) {
        e.preventDefault();
        capturarPeso();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalManualOpen]);

  // Guardar sesión en la API Backend
  const handleGuardar = async () => {
    if (totalHuevos === 0) {
      setAlerta({
        tipo: "error",
        mensaje: "No hay datos recolectados para guardar.",
      });
      return;
    }

    try {
      const nuevoRegistro = {
        idLote: loteSeleccionado,
        fecha: new Date().toLocaleDateString(),
        horaInicio: "08:00 AM",
        horaFin: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        recolector: "Operador Actual",
        tipoClasificacion: "Mixta / Manual",
        estadoSesion: "Completado",
        jumbo: resumen.Jumbo,
        aaa: resumen.AAA,
        aa: resumen.AA,
      };

      await produccionService.create(nuevoRegistro);
      setAlerta({
        tipo: "success",
        mensaje: "¡Producción guardada correctamente!",
      });

      // Reiniciar contador local y actualizar historial
      setResumen({ Jumbo: 0, AAA: 0, AA: 0, A: 0, B: 0, C: 0 });
      setPesoActual(0.0);
      refetch();
    } catch {
      setAlerta({
        tipo: "error",
        mensaje: "Error al conectar con la API backend.",
      });
    }
  };

  return (
    <MainLayout>
      <div className="space-y-5">
        {/* Alertas globales */}
        {alerta && <Alert tipo={alerta.tipo} mensaje={alerta.mensaje} />}
        {error && <Alert tipo="error" mensaje={`Error API: ${error}`} />}

        {/* BARRA SUPERIOR: SELECCIÓN DE LOTE ACTIVO */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              📋 Lote activo:
            </span>
            <select
              value={loteSeleccionado}
              onChange={(e) => setLoteSeleccionado(e.target.value)}
              className="bg-gray-100 text-gray-800 text-sm font-medium px-3 py-2 rounded-lg border-none focus:ring-2 focus:ring-[#3CA360]/30 outline-none cursor-pointer"
            >
              <option value="Lote #3">Lote #3 - Isa-Brown</option>
              <option value="Lote #2">Lote #2 - Isa-Brown</option>
              <option value="Lote #1">Lote #1 - Isa-Brown</option>
            </select>
            <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-medium bg-emerald-50 px-2.5 py-1 rounded-md">
              <CheckCircle2 className="w-4 h-4" />
              {loteSeleccionado} seleccionado
            </div>
          </div>

          <button className="p-2 bg-gray-800 hover:bg-gray-900 text-white rounded-lg transition-colors">
            <QrCode className="w-5 h-5" />
          </button>
        </div>

        {/* BÁSCULA + RESUMEN */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* BÁSCULA POS */}
          <div className="lg:col-span-7 bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wide">
                  BÁSCULA POS (COM7)
                </h2>
                <div className="p-2 bg-[#10B981] text-white rounded-lg shadow-sm">
                  <Scale className="w-4 h-4" />
                </div>
              </div>

              {/* Pantalla digital de peso */}
              <div className="bg-[#0F172A] text-white rounded-2xl p-8 text-center shadow-inner relative overflow-hidden">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest block mb-2">
                  PESO ACTUAL
                </span>
                <div className="text-6xl font-black tracking-tight my-2">
                  {pesoActual.toFixed(1)}{" "}
                  <span className="text-4xl font-light text-slate-300">g</span>
                </div>
                <button
                  onClick={capturarPeso}
                  className="inline-block mt-3 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs px-4 py-1.5 rounded-full border border-slate-700 transition-all cursor-pointer"
                >
                  Presiona <span className="font-bold text-white">ESPACIO</span>{" "}
                  o clic aquí para clasificar
                </button>
              </div>
            </div>

            {/* Estado de conexión */}
            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
              <span className="text-gray-400 font-medium">
                Categoría actual: {obtenerCategoriaPorPeso(pesoActual) || "-"}
              </span>

              <div className="flex items-center gap-2 text-amber-600 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-100 max-w-md">
                <AlertTriangle className="w-5 h-5 shrink-0" />
                <span className="text-[11px] leading-tight font-medium">
                  Modo Simulación Activo (Comunica con localhost:3000/api)
                </span>
              </div>
            </div>
          </div>

          {/* RESUMEN DE PRODUCCIÓN */}
          <div className="lg:col-span-5 bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wide">
                  RESUMEN DE PRODUCCIÓN
                </h2>
              </div>

              {/* Grid de Clasificación */}
              <div className="grid grid-cols-2 gap-y-3 gap-x-6 text-sm text-gray-600 font-medium my-4">
                {Object.entries(resumen).map(([cat, val]) => (
                  <div
                    key={cat}
                    className="flex items-center justify-between border-b border-gray-50 pb-2"
                  >
                    <span className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>
                      {cat}
                    </span>
                    <span className="font-bold text-gray-800">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* BOTONES Y TOTAL */}
            <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-gray-400 uppercase">
                  TOTAL LOTE:
                </span>
                <span className="text-lg font-black text-emerald-600 ml-2">
                  {totalHuevos}
                </span>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalManualOpen(true)}
                  className="bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold px-3 py-2 rounded-lg flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  Manual
                </button>
                <button
                  onClick={handleGuardar}
                  className="bg-[#10B981] hover:bg-emerald-600 text-white text-xs font-semibold px-3 py-2 rounded-lg flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  Guardar
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* HISTORIAL RECIENTE REUTILIZANDO DATATABLE */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center gap-2 mb-4">
            <History className="w-5 h-5 text-gray-700" />
            <h2 className="text-base font-bold text-gray-800">
              Historial Reciente (Desde API)
            </h2>
          </div>

          {loading ? (
            <Loader texto="Cargando historial de producción..." />
          ) : (
            <DataTable columnas={columnas} datos={historial} />
          )}
        </div>
      </div>

      {/* MODAL CLASIFICACIÓN MANUAL */}
      <ModalClasificacionManual
        isOpen={isModalManualOpen}
        onClose={() => setIsModalManualOpen(false)}
        onGuardar={handleGuardarClasificacionManual}
        loteSeleccionado={{
          id: loteSeleccionado.replace(/\D/g, "") || "3",
          raza: "Isa-Brown",
          fecha: "25/07/2026",
        }}
      />
    </MainLayout>
  );
}