import { FileText, Sparkles, Code2, Mail, Table, HardDrive, ListChecks, ClipboardList, TrendingUp } from "lucide-react";

const ICONS = { form: ClipboardList, ai: Sparkles, code: Code2, mail: Mail, sheet: Table, drive: HardDrive, doc: FileText, check: ListChecks, up: TrendingUp };

export default function Flow({ steps, vertical }) {
  return (
    <ol className={vertical ? "flow vertical" : "flow"} aria-label="Workflow steps">
      {steps.map(([icon, name, note]) => {
        const Icon = ICONS[icon];
        return (
          <li key={name}>
            <span className="node"><Icon size={20} aria-hidden="true" /></span>
            <span>{name}{note && <small>{note}</small>}</span>
          </li>
        );
      })}
    </ol>
  );
}
