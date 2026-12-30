
async function checkCreditKey(value){
 if(typeof value!=="string")return false;
 const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(value));
 return Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,"0")).join("")==="d44994559e14c9589c95543d0e286d6846b2e6c592f123ebdf1b1d58b6268486";
}
