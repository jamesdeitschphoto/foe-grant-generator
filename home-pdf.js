export async function generateHomeGrant(PDFDocument, templateBytes, charity, grant) {
  const ein = String(charity.ein || "").replace(/\D/g,"");
  const amount = Number(grant.amount);
  if (charity.fund !== "H.O.M.E. Fund" || grant.type !== "Turn-Around" || !["Aerie","Auxiliary","Joint"].includes(grant.organization) || ein.length !== 9 || !charity.payee || !Number.isFinite(amount) || amount <= 0) throw new Error("Invalid HOME grant information.");
  const purposes = charity.purpose || [];
  if (!purposes.length || purposes.some(p=>!["Research","Educational Materials","EquipmentSupplies"].includes(p))) throw new Error("Verify grant purpose.");
  const doc = await PDFDocument.load(templateBytes);
  const form = doc.getForm();
  // Clear inherited selections and registration values before filling.
  for (const name of ["Research","Educational Materials","EquipmentSupplies","Aerie","Auxiliary","Joint"]) form.getCheckBox(name).uncheck();
  form.getTextField("OR Canadian Registration").setText("");
  for (let i=1;i<=11;i++) form.getTextField("Text"+i).setText("");
  const values = {"DepartmentSite":charity.department,"Total Amount Included":amount.toFixed(2),"Address":charity.address,"City":charity.city,"StateProv":charity.state,"Zip":charity.zip,"Contact":charity.contact,"Phone":charity.phone,"Email address for organizations contact":charity.email,"Check Payable to 1":charity.payee,"Club Name":"Huntsville","undefined_2":"3263","Presentation Date checks must be cashed within 90 days of issue date 1":grant.presentationDate};
  [...ein].forEach((digit,i)=>values["Text"+(i+1)]=digit);
  for (const [name,value] of Object.entries(values)) form.getTextField(name).setText(String(value ?? ""));
  for (const name of [grant.organization,...purposes]) form.getCheckBox(name).check();
  return doc.save();
}
