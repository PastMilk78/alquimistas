import Link from "next/link";

export default function Home() {
  return (
    <div className="">
      <header className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-semibold">Inicio</h1>
        <p className="text-sm text-neutral-500 mt-1">Accesos rápidos</p>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Link className="rounded-lg border p-4 hover:bg-neutral-50 dark:hover:bg-neutral-900" href="/ordenes">
          <h3 className="font-medium">Crear Comanda</h3>
          <p className="text-xs text-neutral-500">Alta rápida de estudio para paciente</p>
        </Link>
        <Link className="rounded-lg border p-4 hover:bg-neutral-50 dark:hover:bg-neutral-900" href="/captura">
          <h3 className="font-medium">Registrar Resultado</h3>
          <p className="text-xs text-neutral-500">Captura por área con validaciones</p>
        </Link>
        <Link className="rounded-lg border p-4 hover:bg-neutral-50 dark:hover:bg-neutral-900" href="/panel">
          <h3 className="font-medium">Panel de Resultados</h3>
          <p className="text-xs text-neutral-500">Consolidado, filtros y exportación</p>
        </Link>
        <Link className="rounded-lg border p-4 hover:bg-neutral-50 dark:hover:bg-neutral-900" href="/sucursales">
          <h3 className="font-medium">Sucursales y Recursos</h3>
          <p className="text-xs text-neutral-500">Disponibilidad por área y equipos</p>
        </Link>
        <Link className="rounded-lg border p-4 hover:bg-neutral-50 dark:hover:bg-neutral-900" href="/chat">
          <h3 className="font-medium">Chat Interno</h3>
          <p className="text-xs text-neutral-500">Grupos por área y mensajes urgentes</p>
        </Link>
        <Link className="rounded-lg border p-4 hover:bg-neutral-50 dark:hover:bg-neutral-900" href="/admin">
          <h3 className="font-medium">Administración</h3>
          <p className="text-xs text-neutral-500">Usuarios, roles, áreas y pruebas</p>
        </Link>
      </section>
    </div>
  );
}
