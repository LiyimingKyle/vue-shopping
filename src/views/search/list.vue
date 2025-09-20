<template>
  <div class="search">
    <van-nav-bar fixed title="商品列表" left-arrow @click-left="router.go(-1)" />

    <van-search
      readonly
      shape="round"
      background="#ffffff"
      :model-value="querySearch || '搜索商品'"
      show-action
      @click="router.push('/search')"
    >
      <template #action>
        <van-icon class="tool" name="apps-o" />
      </template>
    </van-search>

    <!-- 排序选项按钮 -->
    <div class="sort-btns">
      <div class="sort-item">综合</div>
      <div class="sort-item">销量</div>
      <div class="sort-item">价格</div>
    </div>

    <div class="goods-list">
      <GoodsItem v-for="item in proList" :key="item.goods_id" :item="item"></GoodsItem>
    </div>
  </div>
</template>

<script setup lang="ts">
import GoodsItem from '@/components/GoodsItem.vue'
import { useRouter, useRoute } from 'vue-router'
import { onMounted, ref } from 'vue'
import { getProList } from '@/api/product.ts'
import { computed } from 'vue'

const router = useRouter()
const route = useRoute()
const querySearch = computed(() => {
  const val = route.query.search
  if (Array.isArray(val)) return val[0] || ''
  return (val as string) || ''
})
const proList = ref([])
onMounted(async () => {
  const { data: { list } } = await getProList({
    categoryId: route.query.categoryId,
    goodsName: querySearch.value,
    page: 1
  })
  proList.value = list.data
  console.log(list.data)
  console.log(proList)
})

</script>

<style lang="less" scoped>
.search {
  padding-top: 46px;

  ::v-deep .van-icon-arrow-left {
    color: #333;
  }

  .tool {
    font-size: 24px;
    height: 40px;
    line-height: 40px;
  }

  .sort-btns {
    display: flex;
    height: 36px;
    line-height: 36px;

    .sort-item {
      text-align: center;
      flex: 1;
      font-size: 16px;
    }
  }
}

// 商品样式
.goods-list {
  background-color: #f6f6f6;
}
</style>
