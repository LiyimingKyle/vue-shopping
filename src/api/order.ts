import request from '@/utils/request.ts'
export interface CartOrder {
  cartIds: string[] | string
}

export interface GoodsOrder {
  goodsId: string
  goodsNum: number
  goodsSkuId: string
}

export function checkOrder(mode: string,obj:CartOrder | GoodsOrder ){
  return request.post('/checkout/order', {
    params: {
      mode,
      delivery: 10,
      couponId: 0,
      isUsePoints: 0,
      ...obj
    }
  })
}
