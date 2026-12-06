import { useState } from "react";
import { Download, LoaderCircle } from "lucide-react";
import { toast } from "react-toastify";
import { generateOrderReceipt } from "../../utils/generateOrderReceipt";
const DownloadReceiptButton = ({ order }) => {
 const [busy,setBusy]=useState(false);
 const download=async()=>{if(!order?._id||busy)return;setBusy(true);try{await generateOrderReceipt(order);toast.success("Your order receipt has been downloaded.");}catch(err){console.error("Receipt generation failed:",err);toast.error("We couldn't generate your receipt. Please try again.");}finally{setBusy(false);}};
 return <button type="button" onClick={download} disabled={busy||!order?._id} className="inline-flex items-center justify-center gap-2 rounded-xl bg-(--nc-primary) px-4 py-3 text-sm font-extrabold text-[#071521] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60">{busy?<LoaderCircle size={17} className="animate-spin"/>:<Download size={17}/>} {busy?"Preparing PDF...":"Download PDF receipt"}</button>;
};
export default DownloadReceiptButton;
