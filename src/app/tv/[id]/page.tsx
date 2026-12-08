import { notFound } from 'next/navigation';
import DetailPage from '@/components/DetailPage';
import { getTitle } from '@/lib/catalog';
export default async function Page({params}:{params:Promise<{id:string}>}){const {id}=await params;const item=await getTitle(id,'TV');if(!item)notFound();return <DetailPage item={item}/>;}
