export interface User {
  userId: string;
  token: string;
}
export interface CartOrder { cartIds: string }
export interface GoodsOrder{
  goodsId: string; goodsNum: number; goodsSkuId: string
}
