import type { SchemaTable } from "@/lib/schema";
import TableField from "@/components/table-field";
import styles from "./table-node.module.scss";

type TableNodeProps = {
  table: SchemaTable;
};

export default function TableNode({ table }: TableNodeProps) {
  return (
    <section className={styles.table} aria-label={`Table ${table.name}`}>
      <h2 className={styles.tableName}>{table.name}</h2>
      <div className={styles.fields}>
        {table.fields.map((field) => (
          <TableField field={field} key={field.name} />
        ))}
      </div>
    </section>
  );
}
