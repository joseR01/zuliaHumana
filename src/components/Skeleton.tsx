/** Skeleton loading para cards de propuestas. Muestra una versión en gris del layout de la card. */
interface PropuestaSkeletonGridProps {
  count?: number;
}

export default function PropuestaSkeleton() {
  return (
    <article className="bg-zulia-gray-light rounded-xl overflow-hidden shadow-md animate-pulse">
      {/* Imagen placeholder */}
      <div className="w-full h-48 bg-zulia-gray" />

      {/* Contenido placeholder */}
      <div className="p-5 space-y-3">
        {/* Fecha */}
        <div className="h-3 bg-zulia-gray rounded w-20" />

        {/* Título */}
        <div className="h-5 bg-zulia-gray rounded w-3/4" />

        {/* Descripción línea 1 */}
        <div className="h-3 bg-zulia-gray rounded w-full" />

        {/* Descripción línea 2 */}
        <div className="h-3 bg-zulia-gray rounded w-5/6" />

        {/* "Leer más" */}
        <div className="h-3 bg-zulia-gray rounded w-16 mt-4" />
      </div>
    </article>
  );
}

/** Grid de skeletons que simula la carga de propuestas. */
export function PropuestaSkeletonGrid({
  count = 6,
}: PropuestaSkeletonGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {Array.from({ length: count }).map((_, index) => (
        <PropuestaSkeleton key={index} />
      ))}
    </div>
  );
}
