import type { SchemaField } from "@/lib/schema";
import styles from "./table-node.module.scss";

type TableFieldProps = {
  field: SchemaField;
};

export default function TableField({ field }: TableFieldProps) {
  return (
    <div className={styles.field}>
      <span className={styles.fieldName}>{field.name}</span>
      <span className={styles.fieldType}>{field.type}</span>
    </div>
  );
}
