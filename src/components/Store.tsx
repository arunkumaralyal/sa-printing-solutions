'use client';
import {useEffect, useRef} from 'react';
import {storefront} from '../lib/store.mjs';
import * as seed from '../lib/seedData';
import * as db from '../lib/db';

const initial = {
  products:seed.initialProducts, categories:seed.initialCategories,
  settings:seed.initialSettings, reviews:[], offers:[], gallery:seed.initialGallery,
};
export default function Store({page}:{page:string}) {
  const ref=useRef<HTMLDivElement>(null);
  const first=storefront(initial,page);
  useEffect(()=>{
    const root=ref.current!;
    const initialView=storefront(initial,page);
    let dispose=initialView.bind(root);
    let active=true;
    if(db.supabase) {
      Promise.all([db.getProducts(),db.getCategories(),db.getSettings(),db.getGalleryItems(),db.getOffers(),db.getReviews()])
        .then(([products,categories,settings,gallery,offers,reviews])=>{
          if(!active || root.querySelector('dialog[open]') || root.contains(document.activeElement))return;
          const view=storefront({products,categories,settings,gallery,offers,reviews,defaults:seed.initialProducts},page);
          dispose();
          root.innerHTML=view.html;
          dispose=view.bind(root);
        }).catch(console.error);
    }
    return ()=>{active=false;dispose()};
  },[page]);
  return <div ref={ref} className="shop" dangerouslySetInnerHTML={{__html:first.html}}/>;
}
