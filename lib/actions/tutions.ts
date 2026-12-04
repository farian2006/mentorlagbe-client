const BASE_URL = process.env.NEXT_PUBLIC_API_URL ||  "http://localhost:5000"

import { TuitionPost } from "@/lib/tuition"


export async function createTution(post: TuitionPost) {
  const res = await fetch(`${BASE_URL}/tutions`, {
    method:"POST",
    headers:{
        "content-type":"application/json"
    },
    body:JSON.stringify(post),
    signal:AbortSignal.timeout(15000),
  })
  if(!res.ok){
    throw new Error(`Failed to create job (HTTP ${res.status})`)
  }
  return res.json()
}

export const getTutions = async(query=''):Promise<TuitionPost[]> => {
  const res = await fetch(`${BASE_URL}/jobs?${query}`,{
    cache:"no-store",
  })
  if(!res.ok){
     throw new Error(`Failed to load Tutions (HTTP ${res.status})`)
  }
  return res.json()
}
