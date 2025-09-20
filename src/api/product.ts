import { request } from '@/utils/request.ts'
import type { ComputedRef } from 'vue'
import type { LocationQueryValue, RouteParamValue } from 'vue-router'

export const getProList = (obj: {
  page: number;
  goodsName: ComputedRef<string | null | LocationQueryValue[]>;
  categoryId: string | null | LocationQueryValue[]
}) => {
  const { categoryId, goodsName, page } = obj
  return request.get('/goods/list', {
    params: {
      categoryId,
      goodsName,
      page
    }
  })
}
export const getProDetail = (goodsId: string | RouteParamValue[]) => {
  return request.get(`/goods/detail`, {
    params: {
      goodsId
    }
  })
}
export const getProComments = (goodsId: string | RouteParamValue[], limit: number) => {
  return request.get('/comment/listRows', {
    params: {
      goodsId,
      limit
    }
  })

}
