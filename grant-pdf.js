// Browser PDF engine. Pass the pinned pdf-lib PDFDocument implementation.
const FUNDS = Object.freeze({"Alzheimer's & Neurological Fund":"Check Box1","Cancer Fund":"Check Box2","Children's Fund":"Check Box3","Diabetes Fund":"Check Box4","Golden Age Fund":"Check Box5","Heart Fund":"Check Box6","Kidney Fund":"Check Box18","Muscular Dystrophy Fund":"Check Box19","Parkinson's Fund":"Check Box20","Spinal Cord Injury Fund":"Check Box21"});
export async function generateGrant(PDFDocument, templateBytes, charity, grant) {
  if (charity.fund === "H.O.M.E. Fund") throw new Error("H.O.M.E. template mapping is not yet verified.");
  const fund = FUNDS[charity.fund];
  const ein = String(charity.ein || "").replace(/\D/g,"");
  const amount = Number(grant.amount);
  if (!fund || ein.length !== 9 || !charity.payee || !Number.isFinite(amount) || amount <= 0) throw new Error("Missing or invalid fund, FEIN, payee or amount.");
  if (!["State Funded","Turn-Around"].includes(grant.type) || !["Aerie","Auxiliary","Joint"].includes(grant.organization)) throw new Error("Invalid grant type or submitting organization.");
  const doc = await PDFDocument.load(templateBytes);
  const form = doc.getForm();
  for (const name of [...Object.values(FUNDS),"Check Box7","Check Box8","StateProv Funded","Earmarked","TurnAround DOES NOT REQUIRE STATEPROV APPROVAL","Research","Educational Materials","EquipmentSupplies","Aerie","Auxiliary","Joint"]) form.getCheckBox(name).uncheck();
  form.getTextField("OR Canadian Registration").setText("");
  form.getTextField("StateProvincial Funds Requested").setText("");
  const values = {"DepartmentSite":charity.department,"Address":charity.address,"City":charity.city,"StateProv":charity.state,"Zip":charity.zip,"Contact":charity.contact,"Phone":charity.phone,"Email address for organizations contact":charity.email,"Check Payable to 1":charity.payee,"Club Name":"Huntsville","undefined_3":"3263","Presentation Date checks must be cashed within 90 days of issue date 1":grant.presentationDate};
  if (grant.type === "State Funded") values["StateProvincial Funds Requested"] = amount.toFixed(2);
  [...ein].forEach((digit,i)=>values["Text"+(i+5)]=digit);
  const purposes = charity.purpose || [];
  if (!purposes.length || purposes.some(p=>!["Research","Educational Materials","EquipmentSupplies"].includes(p))) throw new Error("Verify grant purpose.");
  const checks = [fund,grant.organization,grant.type==="State Funded"?"StateProv Funded":"TurnAround DOES NOT REQUIRE STATEPROV APPROVAL",...purposes];
  // Only explicitly allowed fields above the Presentation Date line are modified.
  for (const [name,value] of Object.entries(values)) form.getTextField(name).setText(String(value ?? ""));
  for (const name of checks) { const box = form.getCheckBox(name); box.check(); box.defaultUpdateAppearances(); }
  return doc.save();
}

