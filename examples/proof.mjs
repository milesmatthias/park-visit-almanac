// Uses mppx 0.10.1 and viem 2.56.9. This demo signs one proof with a new,
// unfunded, in-memory key and refuses any other offer. No wallet or RPC.
import {Mppx,tempo} from 'mppx/client'
import {Challenge,Credential,Receipt,BodyDigest,PaymentRequest} from 'mppx'
import {privateKeyToAccount,generatePrivateKey} from 'viem/accounts'
import {createClient,custom,zeroAddress} from 'viem'
import {tempoModerato} from 'viem/chains'

export async function tryProof(path,example,progress=()=>{},request=fetch) {
  if(!['/mpp/park-months','/mpp/postgres-fleet'].includes(path))throw Error('Unknown demo')
  const realm='tools.softwarebymiles.com'
  const url='https://'+realm+path
  const body=JSON.stringify(example)
  const send=authorization=>request(url,{method:'POST',body,credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',headers:{
    'Content-Type':'application/json',...(authorization?{Authorization:authorization}:{})}})
  const first=await send()
  if(first.status!==402)throw Error('Expected a challenge. HTTP '+first.status)
  const c=Challenge.fromResponse(first),r=c.request
  if(c.intent!=='charge'||c.method!=='tempo'||c.realm!==realm||r.amount!=='0'||r.recipient!==zeroAddress||
     r.methodDetails?.chainId!==42431||r.currency!=='0x20c0000000000000000000000000000000000000'||
     !c.expires||Date.parse(c.expires)<=Date.now()||PaymentRequest.deserialize(c.opaque).binding!==BodyDigest.compute('POST '+path+'\n'+body))
      throw Error('The offer does not match this $0 test. Stopped.')
  progress('402 received. Signing a $0 proof in memory…')
  const account=privateKeyToAccount(generatePrivateKey())
  const getClient=()=>createClient({chain:tempoModerato,transport:custom({request:async()=>{throw Error('RPC disabled')}},{retryCount:0})})
  const signer=Mppx.create({polyfill:false,methods:[tempo.charge({account,allowedChainIds:[42431],expectedChainId:42431,expectedRecipients:[zeroAddress],getClient})]})
  const auth=await signer.createCredential(first)
  if(Credential.deserialize(auth).payload.type!=='proof')throw Error('Only proofs are accepted.')
  const answer=await send(auth)
  if(answer.status!==200)throw Error('The proof was rejected. HTTP '+answer.status)
  const receipt=Receipt.fromResponse(answer)
  if(receipt.status!=='success'||receipt.reference!==c.id||receipt.method!=='tempo')throw Error('Receipt mismatch')
  return {challenge:first.status,amount:r.amount,method:c.method,mode:'proof',status:answer.status,receipt:receipt.status,result:await answer.json()}
}

const result=await tryProof("/mpp/park-months",{
  "parks": [
    "YELL"
  ],
  "months": [
    6,
    7,
    8,
    9
  ],
  "start_year": 2021,
  "end_year": 2025
})
console.log(JSON.stringify(result,null,2))
