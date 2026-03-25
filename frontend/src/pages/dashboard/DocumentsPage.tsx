import { FaFilePdf, FaFileWord, FaFileAlt, FaDownload, FaEye, FaFolderOpen } from "react-icons/fa";

const documents = [
  { icon: FaFilePdf, name: "Tax Return 2024.pdf", type: "PDF", size: "1.2 MB", date: "Mar 10, 2026", category: "Tax" },
  { icon: FaFileWord, name: "Service Agreement.docx", type: "DOCX", size: "340 KB", date: "Feb 28, 2026", category: "Legal" },
  { icon: FaFilePdf, name: "Financial Report Q1.pdf", type: "PDF", size: "2.1 MB", date: "Feb 15, 2026", category: "Reports" },
  { icon: FaFileAlt, name: "Payroll Summary Jan.pdf", type: "PDF", size: "890 KB", date: "Feb 1, 2026", category: "Payroll" },
  { icon: FaFileWord, name: "Business Registration.docx", type: "DOCX", size: "210 KB", date: "Jan 20, 2026", category: "Legal" },
  { icon: FaFilePdf, name: "T4 Slips 2024.pdf", type: "PDF", size: "560 KB", date: "Jan 15, 2026", category: "Tax" },
];

const categoryColors: Record<string, string> = {
  Tax: "bg-blue-50 text-blue-600",
  Legal: "bg-purple-50 text-purple-600",
  Reports: "bg-green-50 text-green-600",
  Payroll: "bg-orange-50 text-orange-500",
};

const DocumentsPage = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-xl font-semibold text-foreground">Documents</h2>
        <p className="text-sm text-muted-foreground mt-1">Access and manage all your files</p>
      </div>
    </div>

    {/* Category summary */}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {[
        { icon: FaFilePdf, label: "Tax", count: 2, color: "bg-blue-50 text-blue-600" },
        { icon: FaFileWord, label: "Legal", count: 2, color: "bg-purple-50 text-purple-600" },
        { icon: FaFolderOpen, label: "Reports", count: 1, color: "bg-green-50 text-green-600" },
        { icon: FaFileAlt, label: "Payroll", count: 1, color: "bg-orange-50 text-orange-500" },
      ].map((cat) => (
        <div key={cat.label} className="rounded-xl border border-border bg-white p-4 flex items-center gap-3">
          <div className={`h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0 ${cat.color}`}>
            <cat.icon className="h-4 w-4" />
          </div>
          <div>
            <p className="text-lg font-bold text-foreground">{cat.count}</p>
            <p className="text-xs text-muted-foreground">{cat.label}</p>
          </div>
        </div>
      ))}
    </div>

    {/* Documents list */}
    <div className="rounded-xl border border-border bg-white overflow-hidden">
      <div className="px-6 py-4 border-b border-border">
        <h3 className="font-semibold text-foreground">All Documents</h3>
      </div>
      <div className="divide-y divide-border">
        {documents.map((doc) => (
          <div key={doc.name} className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50 transition-colors">
            <div className="h-10 w-10 rounded-xl bg-slate-100 flex items-center justify-center flex-shrink-0">
              <doc.icon className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{doc.name}</p>
              <p className="text-xs text-muted-foreground">{doc.size} · {doc.date}</p>
            </div>
            <span className={`text-xs font-medium px-2.5 py-1 rounded-full hidden sm:inline-flex ${categoryColors[doc.category]}`}>
              {doc.category}
            </span>
            <div className="flex items-center gap-2">
              <button className="h-8 w-8 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-accent/10 hover:text-accent transition-colors">
                <FaEye className="h-3.5 w-3.5" />
              </button>
              <button className="h-8 w-8 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-accent/10 hover:text-accent transition-colors">
                <FaDownload className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default DocumentsPage;
