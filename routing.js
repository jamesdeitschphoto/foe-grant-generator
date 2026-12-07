export function grantDestination(charity, grant, year) {
  if (!Number.isInteger(year) || year < 2027) throw Error("Select a valid grant calendar year.");
  const home = charity.fund === "H.O.M.E. Fund";
  const type = home ? "Turn-Around" : grant.type;
  const org = grant.organization;
  if (!["Aerie","Auxiliary","Joint"].includes(org) || !["State Funded","Turn-Around"].includes(type)) throw Error("Invalid grant selection.");
  const local = type === "Turn-Around";
  const destinationOrg = local && org === "Joint" ? grant.destinationOrganization : org;
  if (local && !["Aerie","Auxiliary"].includes(destinationOrg)) throw Error("Select Aerie or Auxiliary filing location for this joint local grant.");
  // Directory stores exact existing folder names and filename prefixes.
  const route = local ? charity.filing?.[destinationOrg] : charity.filing?.State;
  if (!route?.fundFolder || !route?.charityFolder || !route?.filenamePrefix) throw Error("Charity filing location has not been verified.");
  for (const part of [route.fundFolder,route.charityFolder,route.filenamePrefix]) if (/[\\/:*?"<>|]/.test(part) || part === "." || part === "..") throw Error("Invalid filing name.");
  const folder = ["FOE","Charity","Grants",String(year),...(local?["Local",destinationOrg]:["State"]),route.fundFolder,route.charityFolder].join("/");
  const filename = route.filenamePrefix+" "+(local?org+" 3263":"State")+" Grant Form "+year+".pdf";
  return {template:home?"home":"standard",type,folder,filename,conflictBehavior:"fail"};
}
export function availableFilename(filename, existingNames) {
  const used=new Set(existingNames.map(n=>n.toLowerCase()));
  if(!used.has(filename.toLowerCase())) return filename;
  const base=filename.replace(/\.pdf$/i,"");
  let n=2;while(used.has((base+" "+n+".pdf").toLowerCase()))n++;
  return base+" "+n+".pdf";
}
