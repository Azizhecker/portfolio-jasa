"use client";
export default function PrintButton(){return <button className="mb-4 rounded-xl bg-indigo-600 p-3 print:hidden" onClick={()=>window.print()}>Cetak / Simpan PDF</button>}
