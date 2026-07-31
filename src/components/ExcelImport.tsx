import React, { useState } from 'react';
import { Upload, FileSpreadsheet, CheckCircle, AlertTriangle, X, Database } from 'lucide-react';
import * as XLSX from 'xlsx';
import { ImportService } from '../services/importService';

export function ExcelImport() {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle' | 'validating' | 'ready' | 'error' | 'success' | 'importing'>('idle');
  const [workbookData, setWorkbookData] = useState<any>(null);
  const [importSummary, setImportSummary] = useState<any>(null);
  const [importErrors, setImportErrors] = useState<string[]>([]);
  const [processedRecords, setProcessedRecords] = useState(0);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    setFile(file);
    setStatus('validating');
    setImportErrors([]);
    
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: 'array' });
        
        const extractedData: any = {};
        let totalRows = 0;
        
        workbook.SheetNames.forEach(sheetName => {
          const rowData = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);
          extractedData[sheetName] = rowData;
          totalRows += rowData.length;
        });
        
        setWorkbookData(extractedData);
        setImportSummary({
          sheets: workbook.SheetNames.length,
          totalRows,
          sheetNames: workbook.SheetNames
        });
        
        setStatus('ready');
      } catch (error) {
        console.error("Error parsing Excel file", error);
        setStatus('error');
      }
    };
    reader.onerror = () => setStatus('error');
    reader.readAsArrayBuffer(file);
  };

  const executeImport = async () => {
    setStatus('importing');
    
    try {
      // In a real full-stack app, this would be a POST to /api/import
      const result = await ImportService.processImport(workbookData);
      
      setProcessedRecords(result.processedRecords);
      if (result.errors.length > 0) {
        setImportErrors(result.errors);
      }
      
      setStatus('success');
    } catch (error: any) {
      console.error(error);
      setImportErrors([error.message || "An unknown error occurred during import."]);
      setStatus('error');
    }
  };

  return (
    <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-white">ETL Data Import</h3>
          <p className="text-sm text-slate-400">Upload Workforce Excel file for automated parsing and mapping</p>
        </div>
        {file && (
          <button onClick={() => { setFile(null); setStatus('idle'); setWorkbookData(null); setImportErrors([]); }} className="p-2 text-slate-400 hover:text-white bg-slate-800 rounded-lg">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {!file ? (
        <div 
          className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${dragActive ? 'border-blue-500 bg-blue-500/10' : 'border-slate-700 bg-slate-900/50 hover:border-slate-500'}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            type="file"
            id="file-upload"
            className="hidden"
            accept=".xlsx,.xls"
            onChange={handleChange}
          />
          <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center">
            <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4">
              <Upload className="w-8 h-8 text-blue-500" />
            </div>
            <p className="text-white font-medium mb-1">Click to upload or drag and drop</p>
            <p className="text-sm text-slate-500">Excel files only (.xlsx, .xls)</p>
          </label>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-4 p-4 border border-slate-800 rounded-xl bg-slate-950/50">
            <FileSpreadsheet className="w-8 h-8 text-emerald-500" />
            <div className="flex-1">
              <h4 className="text-white font-medium">{file.name}</h4>
              <p className="text-xs text-slate-400">{(file.size / 1024).toFixed(1)} KB</p>
            </div>
            {status === 'validating' && <span className="text-sm text-amber-500 animate-pulse">Parsing file...</span>}
            {status === 'ready' && <CheckCircle className="w-5 h-5 text-emerald-500" />}
            {status === 'importing' && <span className="text-sm text-blue-500 animate-pulse">Running ETL Pipeline...</span>}
          </div>

          {status === 'error' && (
            <div className="p-4 border border-rose-500/20 bg-rose-500/10 rounded-xl flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-medium text-rose-500 mb-1">Parsing Failed</h4>
                <p className="text-xs text-slate-300">{importErrors.length > 0 ? importErrors[0] : "The file could not be parsed. Please ensure it is a valid Excel file."}</p>
              </div>
            </div>
          )}

          {status === 'ready' && importSummary && (
            <div className="p-4 border border-emerald-500/20 bg-emerald-500/10 rounded-xl flex items-start gap-3">
              <Database className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <div className="w-full">
                <h4 className="text-sm font-medium text-emerald-500 mb-2">ETL Validation Successful</h4>
                <div className="grid grid-cols-2 gap-4 mb-3">
                  <div className="bg-emerald-500/10 p-3 rounded-lg border border-emerald-500/20">
                    <div className="text-2xl font-bold text-emerald-400">{importSummary.sheets}</div>
                    <div className="text-xs text-emerald-600/80 uppercase tracking-wider">Sheets Found</div>
                  </div>
                  <div className="bg-emerald-500/10 p-3 rounded-lg border border-emerald-500/20">
                    <div className="text-2xl font-bold text-emerald-400">{importSummary.totalRows}</div>
                    <div className="text-xs text-emerald-600/80 uppercase tracking-wider">Total Rows</div>
                  </div>
                </div>
                <div className="text-xs text-slate-400">
                  <span className="font-medium text-slate-300">Sheets detected: </span> 
                  {importSummary.sheetNames.join(', ')}
                </div>
              </div>
            </div>
          )}

          {status === 'ready' && (
            <button 
              onClick={executeImport}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-3 rounded-lg transition-colors shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2"
            >
              <Database className="w-5 h-5" /> Execute Import Pipeline
            </button>
          )}

          {status === 'success' && (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-8 h-8 text-emerald-500" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">ETL Process Complete</h3>
                <p className="text-slate-400">Successfully mapped and imported {processedRecords} records into the database.</p>
              </div>
              {importErrors.length > 0 && (
                <div className="mt-4 p-4 border border-amber-500/20 bg-amber-500/10 rounded-xl text-left">
                  <h4 className="text-sm font-bold text-amber-500 mb-2 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" /> 
                    {importErrors.length} Validation Warnings
                  </h4>
                  <ul className="text-xs text-amber-400/80 space-y-1 list-disc pl-4 h-24 overflow-y-auto custom-scrollbar">
                    {importErrors.map((err, idx) => (
                      <li key={idx}>{err}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
