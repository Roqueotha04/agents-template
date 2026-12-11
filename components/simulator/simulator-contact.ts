const DEFAULT_SIMULATOR_PHONE = "+54 9 11 5555 0001";
const DEFAULT_SIMULATOR_NAME = "Cliente de prueba";

export interface SimulatorContact {
  phone: string;
  name: string;
}

function filledText(value: string | string[] | undefined): string | null {
  return typeof value === "string" && value.trim() !== "" ? value.trim() : null;
}

export function resolveSimulatorContact(searchParams: Record<string, string | string[] | undefined>): SimulatorContact {
  return {
    phone: filledText(searchParams.telefono) ?? DEFAULT_SIMULATOR_PHONE,
    name: filledText(searchParams.nombre) ?? DEFAULT_SIMULATOR_NAME,
  };
}
