import {Testesdata} from '@/data/test'

type pageProps={
  params: Promise<{slug:string}>
}
export default async function TestSlugPage({params}:pageProps){
  const {slug} = await params
  const pattren = Testesdata.find((item)=>item.slug === slug);

  return (
    <>
      <h1>{slug}</h1>
      <h2>{pattren.title}</h2>
      <p>{pattren.description}</p>
    </>
  )
}

