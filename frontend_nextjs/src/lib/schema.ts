export type SchemaField = {
  name: string;
  type: string;
};

export type SchemaTable = {
  name: string;
  fields: SchemaField[];
};

export const defaultTable: SchemaTable = {
  name: "coming_soon",
  fields: [
    { name: "a_lot_of", type: "varchar" },
    { name: "features", type: "varchar" },
    { name: "currently", type: "varchar" },
    { name: "being", type: "varchar" },
    { name: "developed", type: "varchar" },
  ],
};

export function formatDbml(table: SchemaTable) {
  const fields = table.fields.map(({ name, type }) => `  ${name} ${type}`);
  return [`Table ${table.name} {`, ...fields, "}"].join("\n");
}
