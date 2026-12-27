import { listarPorTipo, type Entidad } from "../catalogo/catalogo.ts";

/**
 * Todas las entidades del catálogo, en un solo pedido al módulo `catalogo`
 * (ADR 0029). **Datos reales.** Las usan el inicio y el Catálogo.
 *
 * Pide `procer` porque es el único tipo que existe. El ticket que sume el
 * segundo decide si acá se pide tipo por tipo o si el módulo devuelve todas las
 * entidades juntas (ADR 0034).
 */
export function obtenerEntidades(): Promise<Entidad[]> {
  return listarPorTipo("procer");
}
