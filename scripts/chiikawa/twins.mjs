// 단체 사진에서 잘라 낸 조각이라 흐리거나 잘린 상품은, 같은 디자인의 낱개 상품 자료로 만듭니다.
// 앞은 진열되는 상품, 뒤는 자료를 빌려 오는 상품입니다. 8159는 같은 디자인의 작은 인형을 씁니다.
export const twins={9777:9791,9778:9790,1760:1769,9729:9799,3402:3144,9439:9443,8159:8151};
export function pair(products){
 const by=new Map(products.map(p=>[p.n,p]));
 for(const p of products)if(twins[p.n])p.twin=by.get(twins[p.n]);
 return products;
}
// 모양은 빌려 오되 걸이가 있는 종류인지는 원래 상품을 따릅니다.
export function shape(p,source=p.twin){
 if(!source)return p;
 return p.kind===source.kind?source:{...source,kind:p.kind,gear:undefined,pile:p.n};
}
