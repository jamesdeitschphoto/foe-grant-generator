const graph="https://graph.microsoft.com/v1.0";
const encodePath=path=>path.split("/").map(encodeURIComponent).join("/");
export function oneDrive(accessToken){
 if(!accessToken) throw Error("Sign in to Microsoft first.");
 async function request(path,options={}){
 const response=await fetch(graph+path,{...options,headers:{...options.headers,Authorization:"Bearer "+accessToken}});
 if(!response.ok) throw Error("OneDrive request failed ("+response.status+").");
 return response;
 }
 return {
 async read(path){return (await request("/me/drive/root:/"+encodePath(path)+":/content")).arrayBuffer()},
 async list(folder){let path="/me/drive/root:/"+encodePath(folder)+":/children?$select=name";const names=[];while(path){const page=await (await request(path)).json();names.push(...page.value.map(x=>x.name));path=page["@odata.nextLink"]?.replace(graph,"")||null;}return names},
 async save(folder,filename,bytes){
 const path=encodePath(folder+"/"+filename);
 const session=await (await request("/me/drive/root:/"+path+":/createUploadSession",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({item:{"@microsoft.graph.conflictBehavior":"fail",name:filename}})})).json();
 const body=new Uint8Array(bytes);
 const result=await fetch(session.uploadUrl,{method:"PUT",headers:{"Content-Range":"bytes 0-"+(body.byteLength-1)+"/"+body.byteLength},body});
 if(!result.ok||result.status===202)throw Error("Grant upload not completed ("+result.status+").");
 return result.json();
 }
 };
}
