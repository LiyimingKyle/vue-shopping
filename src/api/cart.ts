import request from '@/utils/request'
export function addToCart(goodsId: string, goodsNum: number,goodsSkuId: string){
  return request.post('/cart/add', {
    goodsId,
    goodsNum,
    goodsSkuId
  })
}
export function getCartList(){
  return request.get('/cart/list')
}

export function updateCartCount(goodsId: string, goodsNum: number,goodsSkuId: string){
  return request.post('/cart/update', {
    goodsId,
    goodsNum,
    goodsSkuId
  })
}
export function deleteCart(cartIds: string | string[]){
  return request.post('/cart/clear', {
    cartIds
  })
}
