import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
const money=v=>new Intl.NumberFormat("en-EG",{style:"currency",currency:"EGP"}).format(Number(v)||0);
const date=v=>{if(!v)return "Not available";const d=new Date(v);return Number.isNaN(d.getTime())?"Not available":d.toLocaleString("en-EG");};
export const generateOrderReceipt=async order=>{
 if(!order?._id)throw new Error("A valid order ID is required.");
 const doc=new jsPDF({unit:"mm",format:"a4"});const w=doc.internal.pageSize.getWidth();const m=16;const a=order.shippingAddress||{};
 doc.setFillColor(11,18,32);doc.rect(0,0,w,38,"F");doc.setTextColor(255,255,255);doc.setFont("helvetica","bold");doc.setFontSize(21);doc.text("NexCart",m,17);doc.setFontSize(10);doc.setFont("helvetica","normal");doc.text("ORDER RECEIPT",m,26);doc.setTextColor(0,184,219);doc.setFont("helvetica","bold");doc.text("ORDER CONFIRMED",w-m,19,{align:"right"});
 let y=49;doc.setTextColor(25,35,50);doc.setFont("helvetica","bold");doc.setFontSize(12);doc.text("Order information",m,y);y+=8;doc.setFont("helvetica","normal");doc.setFontSize(9);
 [[`Order ID: ${order._id}`,`Order date: ${date(order.createdAt)}`],[`Status: ${order.status||"Confirmed"}`,`Payment: ${order.paymentMethod==="cash"?"Cash on Delivery":order.paymentMethod||"Not specified"}`],[`Payment status: ${order.paymentStatus||"Pending"}`,""]].forEach(([l,r])=>{doc.text(l,m,y);if(r)doc.text(r,w/2,y);y+=6;});
 y+=3;doc.setFont("helvetica","bold");doc.setFontSize(11);doc.text("Delivery address",m,y);y+=6;doc.setFont("helvetica","normal");doc.setFontSize(9);const addr=[a.fullName,a.phone,a.address,a.city,a.country,a.postalCode].filter(Boolean).join(", ")||"Address not provided";const lines=doc.splitTextToSize(addr,w-m*2);doc.text(lines,m,y);y+=lines.length*5+5;
 const items=Array.isArray(order.items)?order.items:[];autoTable(doc,{startY:y,head:[["Product","Qty","Unit price","Line total"]],body:items.map(i=>{const q=Number(i.quantity)||0,p=Number(i.price)||0;return[i.name||i.product?.name||"Product",String(q),money(p),money(p*q)];}),theme:"grid",headStyles:{fillColor:[11,18,32],textColor:[255,255,255],fontStyle:"bold"},styles:{font:"helvetica",fontSize:8,cellPadding:3,textColor:[35,45,60]},columnStyles:{1:{halign:"right",cellWidth:18},2:{halign:"right",cellWidth:32},3:{halign:"right",cellWidth:32}},margin:{left:m,right:m}});
 let ty=(doc.lastAutoTable?.finalY||y)+10;if(ty>doc.internal.pageSize.getHeight()-60){doc.addPage();ty=22;}
 [["Subtotal",order.subtotal],["Discount",order.discount],["Shipping",order.shippingFee],["Tax",order.tax]].filter(([,v])=>v!==undefined&&v!==null).forEach(([label,value])=>{doc.setFont("helvetica","normal");doc.setFontSize(9);doc.text(label,w-75,ty);doc.text(label==="Discount"&&Number(value)>0?`-${money(value)}`:money(value),w-m,ty,{align:"right"});ty+=6;});
 doc.setDrawColor(210,218,228);doc.line(w-78,ty,w-m,ty);ty+=8;doc.setFont("helvetica","bold");doc.setFontSize(12);doc.text("Order total",w-75,ty);doc.setTextColor(0,135,165);doc.text(money(order.totalPrice),w-m,ty,{align:"right"});
 const pages=doc.getNumberOfPages();for(let p=1;p<=pages;p++){doc.setPage(p);doc.setFont("helvetica","normal");doc.setFontSize(8);doc.setTextColor(120,130,145);doc.text("Thank you for shopping with NexCart.",m,doc.internal.pageSize.getHeight()-10);doc.text(`Page ${p} of ${pages}`,w-m,doc.internal.pageSize.getHeight()-10,{align:"right"});}
 doc.save(`NexCart-Receipt-${String(order._id).slice(-10)}.pdf`);
};
