<template>
  <div class="prodetail">
    <van-nav-bar fixed title="商品详情页" left-arrow @click-left="router.go(-1)" />

    <van-swipe :autoplay="3000" @change="onChange">
      <van-swipe-item v-for="(image, index) in images" :key="index">
        <img :src="image.external_url" loading="lazy" />
      </van-swipe-item>

      <template #indicator>
        <div class="custom-indicator">{{ current + 1 }} / {{ images.length }}</div>
      </template>
    </van-swipe>

    <!-- 商品说明 -->
    <div class="info">
      <div class="title">
        <div class="price">
          <span class="now">￥{{ details.goods_price_min }}</span>
          <span class="oldprice">￥{{ details.goods_price_max }}</span>
        </div>
        <div class="sellcount">{{ details.goods_sales }}</div>
      </div>
      <div class="msg text-ellipsis-2">
        {{ details.goods_name }}
      </div>

      <div class="service">
        <div class="left-words">
          <span><van-icon name="passed" />七天无理由退货</span>
          <span><van-icon name="passed" />48小时发货</span>
        </div>
        <div class="right-icon">
          <van-icon name="arrow" />
        </div>
      </div>
    </div>

    <!-- 商品评价 -->
    <div class="comment">
      <div class="comment-title">
        <div class="left">商品评价 ({{ totals }}条)</div>
        <div class="right">查看更多
          <van-icon name="arrow" />
        </div>
      </div>
      <div class="comment-list">
        <div class="comment-item" v-for="item in comments" :key="item.comment_id">
          <div class="top">
            <img
              :src="item.user.avatar_url || defaultImg"
              alt="">
            <div class="name">{{ item.user.nick_name }}</div>
            <van-rate :size="16" :model-value="item.score" color="#ffd21e" void-icon="star"
                      void-color="#eee" />
          </div>
          <div class="content">
            {{ item.content }}
          </div>
          <div class="time">
            {{ item.create_time }}
          </div>
        </div>
      </div>
    </div>

    <!-- 商品描述 -->
    <div class="desc" v-html="details.content">
    </div>

    <!-- 底部 -->
    <div  class="footer">
      <div @click="router.push('/')" class="icon-home">
        <van-icon name="wap-home-o" />
        <span>首页</span>
      </div>
      <div @click="router.push('/cart')" class="icon-cart">
        <span v-if=" cartTotal >0">{{ cartTotal }}</span>
        <van-icon name="shopping-cart-o" />
        <span>购物车</span>
      </div>
      <div class="btn-add" @click="addFn">加入购物车</div>
      <div class="btn-buy" @click="buyFn">立刻购买</div>
    </div>
    <!--    <van-action-sheet v-model:show="showPanel" :title=" mode === 'buy'?'购买商品':'加入购物车'">-->
    <!--      <div class="content">内容</div>-->
    <!--    </van-action-sheet>-->
    <van-action-sheet v-model:show="showPanel" :title="mode === 'cart' ? '加入购物车' : '立刻购买'">
      <div class="product">
        <div class="product-title">
          <div class="left">
            <img
              :src="details.goods_image"
              alt="">
          </div>
          <div class="right">
            <div class="price">
              <span>¥</span>
              <span class="nowprice">{{ details.goods_price_min }}</span>
            </div>
            <div class="count">
              <span>库存</span>
              <span>{{ details.stock_total }}</span>
            </div>
          </div>
        </div>
        <div class="num-box">
          <span>数量</span>
          <CountBox v-model:modelValue="modelValue"  />
        </div>
        <div class="showbtn" v-if="details.stock_total >0">
          <div class="btn" @click="addCart" v-if="mode ==='cart'">加入购物车</div>
          <div class="btn now" v-if=" mode === 'buyNow'" @click="goBuyNow">立刻购买</div>
        </div>
        <div class="btn-none" v-else>该商品已抢完</div>
      </div>
    </van-action-sheet>
  </div>
</template>

<script setup lang="ts">
import CountBox from '@/components/CountBox.vue'
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { getProComments, getProDetail } from '@/api/product.ts'
import defaultImg from '@/assets/default-avatar.png'
import { useUserStore } from '@/stores/user.ts'
import { Dialog, Toast } from 'vant'
import { addToCart } from '@/api/cart.ts'

const router = useRouter()
const route = useRoute()
// const images = ref([
//   'https://img01.yzcdn.cn/vant/apple-1.jpg',
//   'https://img01.yzcdn.cn/vant/apple-2.jpg'
// ])
const modelValue = ref(1)
const current = ref(0)
const showPanel = ref(false)
let mode = 'cart'
const goodsId = computed(() => {
  return route.params.id
})
const details = ref({})
const images = ref([])
const comments = ref([])
const totals = ref(0)
const cartTotal = ref(0)

async function getGoods() {
  const { data: { detail } } = await getProDetail(goodsId.value)
  details.value = detail
  images.value = detail.goods_images
  console.log(detail)
}

async function getComments() {
  const { data: { list, total } } = await getProComments(goodsId.value, 3)
  comments.value = list
  totals.value = total
  console.log(list, total)
}

onMounted(() => {
  getGoods()
  getComments()
})

function buyFn() {
  showPanel.value = true
  mode = 'buy'
}

function addFn() {
  showPanel.value = true
  mode = 'cart'
}

async function addCart() {
  const userStore = useUserStore()
  if (!userStore.userInfo.token) {
    Dialog.confirm({
      title: '提示',
      message: '请先登录',
      confirmButtonText: '去登录',
      cancelButtonText: '取消'
    }).then(() => {
      router.replace({
        path: '/login',
        query: { backUrl: route.fullPath }
      })
    }).catch(() => {
    })
  }
  const res = await addToCart(details.value.goods_id, modelValue.value, details.value.skuList[0].goods_sku_id)
  const { data } = res
  cartTotal.value = data.cartTotal
  console.log(res)
  Toast('加入购物车成功')
  showPanel.value = false
}

const onChange = (index: number) => {
  current.value = index
}
function goBuyNow() {
  router.push({
    path: '/pay',
    query: {
      mode: 'buyNow',
      goodsId: details.value.goods_id,
      goodsNum: modelValue.value,
      goodsSkuId: details.value.skuList[0].goods_sku_id
    }
  })
}
</script>

<style lang="less" scoped>
.prodetail {
  padding-top: 46px;

  ::v-deep .van-icon-arrow-left {
    color: #333;
  }

  img {
    display: block;
    width: 100%;
  }

  .custom-indicator {
    position: absolute;
    right: 10px;
    bottom: 10px;
    padding: 5px 10px;
    font-size: 12px;
    background: rgba(0, 0, 0, 0.1);
    border-radius: 15px;
  }

  .desc {
    width: 100%;
    overflow: scroll;

    ::v-deep img {
      display: block;
      width: 100% !important;
    }
  }

  .info {
    padding: 10px;
  }

  .title {
    display: flex;
    justify-content: space-between;

    .now {
      color: #fa2209;
      font-size: 20px;
    }

    .oldprice {
      color: #959595;
      font-size: 16px;
      text-decoration: line-through;
      margin-left: 5px;
    }

    .sellcount {
      color: #959595;
      font-size: 16px;
      position: relative;
      top: 4px;
    }
  }

  .msg {
    font-size: 16px;
    line-height: 24px;
    margin-top: 5px;
  }

  .service {
    display: flex;
    justify-content: space-between;
    line-height: 40px;
    margin-top: 10px;
    font-size: 16px;
    background-color: #fafafa;

    .left-words {
      span {
        margin-right: 10px;
      }

      .van-icon {
        margin-right: 4px;
        color: #fa2209;
      }
    }
  }

  .comment {
    padding: 10px;
  }

  .comment-title {
    display: flex;
    justify-content: space-between;

    .right {
      color: #959595;
    }
  }

  .comment-item {
    font-size: 16px;
    line-height: 30px;

    .top {
      height: 30px;
      display: flex;
      align-items: center;
      margin-top: 20px;

      img {
        width: 20px;
        height: 20px;
      }

      .name {
        margin: 0 10px;
      }
    }

    .time {
      color: #999;
    }
  }

  .footer {
    position: fixed;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 55px;
    background-color: #fff;
    border-top: 1px solid #ccc;
    display: flex;
    justify-content: space-evenly;
    align-items: center;

    .icon-home, .icon-cart {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-size: 14px;

      .van-icon {
        font-size: 24px;
      }
    }

    .btn-add,
    .btn-buy {
      height: 36px;
      line-height: 36px;
      width: 120px;
      border-radius: 18px;
      background-color: #ffa900;
      text-align: center;
      color: #fff;
      font-size: 14px;
    }

    .btn-buy {
      background-color: #fe5630;
    }
  }
}

.tips {
  padding: 10px;
}

.product {
  .product-title {
    display: flex;

    .left {
      img {
        width: 90px;
        height: 90px;
      }

      margin: 10px;
    }

    .right {
      flex: 1;
      padding: 10px;

      .price {
        font-size: 14px;
        color: #fe560a;

        .nowprice {
          font-size: 24px;
          margin: 0 5px;
        }
      }
    }
  }

  .num-box {
    display: flex;
    justify-content: space-between;
    padding: 10px;
    align-items: center;
  }

  .btn, .btn-none {
    height: 40px;
    line-height: 40px;
    margin: 20px;
    border-radius: 20px;
    text-align: center;
    color: rgb(255, 255, 255);
    background-color: rgb(255, 148, 2);
  }

  .btn.now {
    background-color: #fe5630;
  }

  .btn-none {
    background-color: #cccccc;
  }
}

.footer .icon-cart {
  position: relative;
  padding: 0 6px;

  .num {
    z-index: 999;
    position: absolute;
    top: -2px;
    right: 0;
    min-width: 16px;
    padding: 0 4px;
    color: #fff;
    text-align: center;
    background-color: #ee0a24;
    border-radius: 50%;
  }
}
</style>
