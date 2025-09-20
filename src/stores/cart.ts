import { defineStore } from 'pinia'
import { deleteCart, getCartList, updateCartCount } from '@/api/cart.ts'

interface CartItem {
  id: string
  goods_id: string
  goods_num: number
  goods_sku_id: string
  goods: {
    goods_price_min: number
    goods_price_max: number
  }
  isChecked?: boolean
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    cartList: [] as CartItem[]
  }),
  getters: {
    cartTotal: (state) => {
      return state.cartList.reduce((total, item) => total + item.goods_num, 0)
    },
    selCartList: (state) => {
      console.log(state.cartList)
      console.log(state.cartList.filter(item => item.isChecked))
      return state.cartList.filter(item => item.isChecked)
    },
    selCartTotal: (state) => {
      return state.cartList
        .filter(item => item.isChecked)
        .reduce((total, item) => total + item.goods_num, 0)
    },
    selPrice: (state) => {
      return state.cartList
        .filter(item => item.isChecked)
        .reduce((total, item) => total + item.goods_num * item.goods.goods_price_min, 0)
        .toFixed(2)
    },
    isAllChecked: (state) => {
      return state.cartList.length > 0 && state.cartList.every(item => item.isChecked)
    }
  },
  actions: {
    setCartList(list: never[]) {
      this.cartList = list
    },
    async getCartAction() {
      const { data } = await getCartList()
      data.list.forEach((item: CartItem) => {
        item.isChecked = true
      })
      this.setCartList(data.list)
    },
    toggleChecked(goodsId: string) {
      const good = this.cartList.find(item => item.goods_id === goodsId)
      if (good) {
        good.isChecked = !good.isChecked
      }
    },
    toggleAllChecked(flag: boolean) {
      this.cartList.forEach(item => item.isChecked = flag)
    },
    async changeCount(goodsId: string, goodsNum: number, goodsSkuId: string) {
      const good = this.cartList.find(item => item.goods_id === goodsId)
      if (good) {
        good.goods_num = goodsNum
        await updateCartCount(goodsId, goodsNum, goodsSkuId)
      }
    },
    async deleteCart() {
      const selCartIds = this.selCartList.map(item => item.id)
      await deleteCart(selCartIds)
      console.log('删除成功')
      await this.getCartAction()
    }
  }
})
